// Abre Chrome o Edge instalados para no depender de una descarga de Playwright.
import { chromium } from 'playwright'

export async function launch() {
  for (const channel of ['chrome', 'msedge', undefined]) {
    try {
      return await chromium.launch(channel ? { channel } : {})
    } catch (e) {
      if (!channel) throw e
    }
  }
}
