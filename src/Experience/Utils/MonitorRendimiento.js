import Stats from 'stats.js'

export default class MonitorRendimiento {
    constructor(gui) {
        this.stats = new Stats()
        this.stats.showPanel(0)
        document.body.appendChild(this.stats.dom)

        this.memoryThreshold = 1200
        this.warningShown = false
        this.frameCount = 0
        this.lastFpsSample = performance.now()

        this.data = {
            fps: 0,
            jsMemoryMB: 0,
            alerta: 'Memoria en rango',
            modoEjecucion: 'Normal',
            tiempoBloquesMS: 0,
            arquitectura: 'CISC'
        }

        const folder = gui.addFolder('Rendimiento')
        folder.add(this.data, 'fps').name('FPS').listen()
        folder.add(this.data, 'jsMemoryMB').name('Heap JS (MB)').listen()
        this.alertController = folder.add(this.data, 'alerta').name('Estado').listen()
        folder.add(this.data, 'modoEjecucion', ['Normal', 'Paralelo']).name('Modo ejecucion')
        folder.add(this.data, 'tiempoBloquesMS').name('Tiempo bloques (ms)').listen()
        folder.add(this.data, 'arquitectura', ['CISC', 'RISC']).name('Arquitectura')

        this.start()
    }

    start() {
        const loop = () => {
            this.stats.begin()
            this.updateFps()
            this.updateMemory()
            this.stats.end()
            requestAnimationFrame(loop)
        }

        loop()
    }

    updateFps() {
        this.frameCount += 1
        const now = performance.now()
        const elapsed = now - this.lastFpsSample

        if (elapsed >= 1000) {
            this.data.fps = Math.round((this.frameCount * 1000) / elapsed)
            this.frameCount = 0
            this.lastFpsSample = now
        }
    }

    updateMemory() {
        if (!performance?.memory) return

        const heapUsedMB = performance.memory.usedJSHeapSize / 1048576
        this.data.jsMemoryMB = Number(heapUsedMB.toFixed(2))

        if (heapUsedMB > this.memoryThreshold && !this.warningShown) {
            this.data.alerta = 'Memoria critica'
            this.warningShown = true
            console.warn('Uso excesivo de memoria. Posible presion de RAM o swap.')
        } else if (heapUsedMB <= this.memoryThreshold && this.warningShown) {
            this.data.alerta = 'Memoria en rango'
            this.warningShown = false
        }
    }

    marcarInicio() {
        this._inicio = performance.now()
    }

    marcarFin() {
        const fin = performance.now()
        this.data.tiempoBloquesMS = Number((fin - this._inicio).toFixed(2))
    }
}
