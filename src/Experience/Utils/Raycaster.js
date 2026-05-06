import * as THREE from 'three'
import BlockPrefab from '../World/BlockPrefab.js'

export default class Raycaster {
    constructor(experience, gui) {
        this.experience = experience
        this.scene = this.experience.scene
        this.camera = this.experience.camera.instance
        this.renderer = this.experience.renderer.instance
        this.physics = this.experience.physics
        this.pointer = new THREE.Vector2()
        this.raycaster = new THREE.Raycaster()

        this.blockPrefab = new BlockPrefab(this.experience)

        this.blockControls = {
            total: 0,
            cantidad: 500,
            addBlocks: () => this.addMoreBlocks(this.blockControls.cantidad),
            removeAll: () => this.removeAllObstacles(),
            memoryUsedMB: 0
        }

        const folder = gui.addFolder('Bloques')
        folder.add(this.blockControls, 'cantidad', [500, 1000, 1500, 2000]).name('Cantidad')
        folder.add(this.blockControls, 'addBlocks').name('Agregar bloques')
        folder.add(this.blockControls, 'removeAll').name('Eliminar todos')
        this.totalController = folder.add(this.blockControls, 'total').name('Total bloques')
        this.totalController.disable()
        this.memoryController = folder.add(this.blockControls, 'memoryUsedMB').name('RAM JS (MB)')
        this.memoryController.disable()

        this.setEvents()
        this._startMemoryTracking()
    }

    setEvents() {
        window.addEventListener('click', (event) => {
            this.pointer.x = (event.clientX / window.innerWidth) * 2 - 1
            this.pointer.y = -(event.clientY / window.innerHeight) * 2 + 1

            this.raycaster.setFromCamera(this.pointer, this.camera)
            const floorMesh = this.experience.world?.floor?.mesh
            if (!floorMesh) return

            this.raycaster.intersectObject(floorMesh)
        })
    }

    addMoreBlocks(count) {
        this.blockPrefab.addMany(Number(count))
        this._updateBlockCount(this.blockPrefab.instances.length)
    }

    removeAllObstacles() {
        this.blockPrefab.instances.forEach(({ mesh, body }) => {
            this.scene.remove(mesh)

            mesh.geometry?.dispose?.()
            if (Array.isArray(mesh.material)) {
                mesh.material.forEach(material => material.dispose?.())
            } else {
                mesh.material?.dispose?.()
            }

            this.physics.world.removeBody(body)
        })

        this.blockPrefab.instances = []
        this._updateBlockCount(0)
    }

    _updateBlockCount(total = 0) {
        this.blockControls.total = total
        this.totalController.updateDisplay()
    }

    _startMemoryTracking() {
        setInterval(() => {
            if (performance?.memory) {
                const mem = performance.memory.usedJSHeapSize / 1048576
                this.blockControls.memoryUsedMB = Number(mem.toFixed(2))
                this.memoryController.updateDisplay()
            }
        }, 1000)
    }
}
