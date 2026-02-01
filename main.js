const { app, BrowserWindow } = require('electron')

const createWindow = () => {
  const win = new BrowserWindow({
    width: 850,
    height: 700
    
  })

  win.loadFile('src/index.html')
}

app.whenReady().then(() => {
  createWindow()
})