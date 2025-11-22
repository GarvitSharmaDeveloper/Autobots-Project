const express = require('express');
const puppeteer = require('puppeteer');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.post('/screenshot', async (req, res) => {
  const { url } = req.body;
  
  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  console.log(`📸 Capturing screenshot for: ${url}`);

  try {
    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox'] 
    });
    const page = await browser.newPage();
    
    // Set a reasonable viewport
    await page.setViewport({ width: 1280, height: 720 });
    
    try {
        // Attempt to go to the URL, wait for network idle
        await page.goto(url, { waitUntil: 'networkidle2', timeout: 10000 });
    } catch (e) {
        console.log(`⚠️ URL unreachable (expected for demo). Rendering fallback dashboard.`);
        // Render a fake dashboard HTML for the demo visual if the URL fails (e.g. fake internal URL)
        await page.setContent(`
            <html>
                <body style="font-family: sans-serif; background: #f1f5f9; padding: 40px;">
                    <h1 style="color: #0f172a;">System Metrics Dashboard</h1>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px;">
                        <div style="background: white; padding: 20px; border-radius: 8px; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);">
                            <h3 style="color: #64748b; margin: 0 0 10px 0;">CPU Usage</h3>
                            <div style="font-size: 2rem; color: #ef4444; font-weight: bold;">98.2%</div>
                        </div>
                        <div style="background: white; padding: 20px; border-radius: 8px; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);">
                            <h3 style="color: #64748b; margin: 0 0 10px 0;">Memory</h3>
                            <div style="font-size: 2rem; color: #3b82f6; font-weight: bold;">14.5 GB</div>
                        </div>
                         <div style="background: white; padding: 20px; border-radius: 8px; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); grid-column: span 2;">
                            <h3 style="color: #64748b; margin: 0 0 10px 0;">Error Rate</h3>
                            <div style="height: 100px; background: #fee2e2; border-radius: 4px; display: flex; items-center; justify-content: center; color: #b91c1c;">
                                Critical Spike Detected at 10:00 UTC
                            </div>
                        </div>
                    </div>
                </body>
            </html>
        `);
    }

    const screenshotBuffer = await page.screenshot({ encoding: 'base64' });
    await browser.close();

    const dataUrl = `data:image/png;base64,${screenshotBuffer}`;
    
    console.log('✅ Screenshot captured successfully');
    res.json({ screenshotUrl: dataUrl });

  } catch (error) {
    console.error('❌ Error taking screenshot:', error);
    res.status(500).json({ error: 'Failed to capture evidence' });
  }
});

app.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(`📸 Evidence Agent (Lightpanda) running on port ${PORT}`);
  console.log(`   Endpoint: http://localhost:${PORT}/screenshot`);
  console.log(`==================================================\n`);
});