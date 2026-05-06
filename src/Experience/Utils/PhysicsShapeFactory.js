import * as CANNON from 'cannon-es'
import * as THREE from 'three'

export function createBoxShapeFromModel(model) {
    const bbox = new THREE.Box3().setFromObject(model)
    const size = new THREE.Vector3()
    bbox.getSize(size)

    return new CANNON.Box(new CANNON.Vec3(
        size.x / 2,
        size.y / 2,
        size.z / 2
    ))
}

export function createTrimeshShapeFromModel(model) {
    const mergedPositions = []
    const mergedIndices = []
    let vertexOffset = 0

    model.updateMatrixWorld(true)

    model.traverse((child) => {
        if (child.isMesh && child.geometry) {
            const geometry = child.geometry.clone().toNonIndexed()
            const position = geometry.attributes.position

            if (!position) return

            const vertexCount = position.count

            for (let i = 0; i < vertexCount; i++) {
                const vertex = new THREE.Vector3().fromBufferAttribute(position, i)
                vertex.applyMatrix4(child.matrixWorld)
                mergedPositions.push(vertex.x, vertex.y, vertex.z)
            }

            for (let i = 0; i < vertexCount / 3; i++) {
                mergedIndices.push(
                    vertexOffset + i * 3,
                    vertexOffset + i * 3 + 1,
                    vertexOffset + i * 3 + 2
                )
            }

            vertexOffset += vertexCount
        }
    })

    if (mergedPositions.length === 0) {
        console.warn('No se pudo construir un Trimesh: modelo sin vertices')
        return null
    }

    const vertices = new Float32Array(mergedPositions)
    const indices = new Uint16Array(mergedIndices)

    return new CANNON.Trimesh(vertices, indices)
}
