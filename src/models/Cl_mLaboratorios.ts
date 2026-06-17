import Cl_mEquipo from "./Cl_mEquipos.js";

export default class Cl_mLaboratorio {
  private _equipos: Cl_mEquipo[] = [];

  setEquipos(equipos: Cl_mEquipo[]): void {
    this._equipos = [...equipos];
  }

  getEquipos(): Cl_mEquipo[] {
    return this._equipos;
  }

  getStats(): { activo: number; reporte: number; mantenimiento: number; total: number } {
    const activo = this._equipos.filter(e => e.estado === "activo").length;
    const reporte = this._equipos.filter(e => e.estado === "reporte").length;
    const mantenimiento = this._equipos.filter(e => e.estado === "mantenimiento").length;
    return { activo, reporte, mantenimiento, total: this._equipos.length };
  }

  private normalizarEstado(estado: string): string {
    if (!estado) return "";
      const valor = estado.toLowerCase().trim();
    if (valor === "reporte" || valor === "reportado") return "reporte";
    return valor;
  }

  filtrar(laboratorio?: string, estado?: string, procesador?: string, memoria?: number): Cl_mEquipo[] {
    return this._equipos.filter(e => {
      const valorLab = String(e.laboratorio);
      const okLab = !laboratorio || valorLab === String(laboratorio);
      const okEst = !estado || this.normalizarEstado(e.estado) === this.normalizarEstado(estado);
      const okCpu = !procesador || e.procesador.toLowerCase().includes(procesador.toLowerCase());
      const okMem = !memoria || e.memoria === memoria;
      return okLab && okEst && okCpu && okMem;
    });
  }

  public porcentajeActivos(laboratorio?: string): number {
    const lista = laboratorio ? this._equipos.filter(e => String(e.laboratorio) === String(laboratorio)) : this._equipos;
    if (!lista.length) return 0;
    const activos = lista.filter(e => this.normalizarEstado(e.estado) === "activo").length;
    return Math.round((activos / lista.length) * 100 * 100) / 100;
  }

  public porcentajeEstadoSeleccionado(estado: string): number {
    if (!estado) return 0;
    if (!this._equipos.length) return 0;
    const estadoBuscado = this.normalizarEstado(estado);
    const cantidadEstado = this._equipos.filter(e => this.normalizarEstado(e.estado) === estadoBuscado).length;
    return Math.round((cantidadEstado / this._equipos.length) * 100 * 100) / 100;
  }
}
