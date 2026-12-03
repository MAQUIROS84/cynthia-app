export const tabInicio = {
  id: "inicio",
  label: "Inicio",
  icon: "🏠",
  render() {
    return `
      <div class="card">
        <h2>Panel Principal de Cynthia</h2>
        <p>Mini App operativa. Desde aquí centralizaremos el estado del Homelab, tareas y herramientas.</p>
      </div>
      <div class="card">
        <h2>Estado del Sistema</h2>
        <p>• Proxmox PVE: Listo para conectar<br>• Pestañas activas: Inicio + Importada</p>
      </div>
    `;
  },
  onMount() {
    // Aquí irán las llamadas fetch o eventos de esta pestaña al abrirse
  }
};
