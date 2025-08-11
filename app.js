import * as THREE from './node_modules/three/build/three.module.js';
import { TrackballControls } from './node_modules/three/examples/jsm/controls/TrackballControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color( "#FFFFFF" ); // #21535b #003153
const camera = new THREE.PerspectiveCamera( 45, window.innerWidth / window.innerHeight, 1, 10000 );
camera.position.set(3000, 2000, 3000);

const renderer = new THREE.WebGLRenderer({antialias: true});
renderer.setSize( window.innerWidth, window.innerHeight );
document.body.appendChild( renderer.domElement );

const controls = new TrackballControls(camera, renderer.domElement);

const createBox = (w, h, d, x, y, z, color) => {
    const geometry = new THREE.BoxGeometry( w, h, d );
    const material = new THREE.MeshBasicMaterial( { color: color } );
    const lMaterial = new THREE.MeshBasicMaterial( { color: 0x000000 } );
    const wireframe = new THREE.WireframeGeometry( geometry );
    const cube = new THREE.Mesh( geometry, material );

    cube.position.set(z, y, z);

    const line = new THREE.LineSegments( wireframe, lMaterial );
    line.material.depthTest = true;
    line.material.opacity = 0.85;
    line.material.transparent = true;
    cube.position.set(x + w / 2, y + h / 2, z + d / 2);
    line.position.set(cube.position.x , cube.position.y, cube.position.z);
    scene.add(cube, line)
}

const createPallet = (w, h, d) => {
    const geometry = new THREE.BoxGeometry( w, 50, d );
    const material = new THREE.MeshBasicMaterial( { color: '#955008' } );
    const lMaterial = new THREE.MeshBasicMaterial( { color: 0x000000 } );
    const wireframe = new THREE.WireframeGeometry( geometry );
    const cube = new THREE.Mesh( geometry, material );
    const palletWireframeGeometry = new THREE.BoxGeometry(w, h, d);
    const palletWireframe = new THREE.WireframeGeometry( palletWireframeGeometry );
    const palletLine = new THREE.LineSegments(palletWireframe, lMaterial);
    const line = new THREE.LineSegments( wireframe, lMaterial );
    line.material.depthTest = true;
    line.material.opacity = 0.85;
    line.material.transparent = true;
    palletLine.material.depthTest = true;
    palletLine.material.opacity = 0.85;
    palletLine.material.transparent = true;
    cube.position.set(w / 2, -25, d / 2);
    line.position.set(w / 2, -25, d / 2);
    palletLine.position.set(w / 2, h / 2, d / 2)
    scene.add( cube, line, palletLine );
}

createPallet(1200, 2200, 800);
createBox( 1200, 500, 800, 0, 0, 0, "#00ccff");
createBox( 500, 500, 800, 500, 500, 0, "#ff1985");
createBox( 500, 500, 800, 0, 500, 0, "#8830E2");
createBox( 500, 50, 800, 0, 1000, 0, "#019B20");
createBox( 500, 50, 800, 0, 1050, 0, "#019B20");
createBox( 500, 50, 800, 0, 1100, 0, "#019B20");
createBox( 500, 50, 800, 0, 1150, 0, "#019B20");
createBox( 500, 50, 800, 0, 1200, 0, "#019B20");
createBox( 200, 250, 200, 500, 1000, 0, "#C54CEC");
createBox( 200, 250, 200, 500, 1000, 200, "##387384");
controls.target.set(1200 / 2, 2200 / 2, 800 / 2)


window.addEventListener( 'resize', onWindowResize, false );

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize( window.innerWidth, window.innerHeight );
	renderer.render( scene, camera );
}

function animate() {
	requestAnimationFrame( animate );
    controls.update();
	renderer.render( scene, camera );
}

animate();