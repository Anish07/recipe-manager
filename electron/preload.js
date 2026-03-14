const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  getRecipes: () => ipcRenderer.invoke('recipes:getAll'),
  saveRecipes: (recipes) => ipcRenderer.invoke('recipes:saveAll', recipes),
});
