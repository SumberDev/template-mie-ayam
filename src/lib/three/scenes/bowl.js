/**
 * Adegan hero: satu mangkuk mie ayam di atas alas baja bundar, difoto seperti benda di sampul majalah.
 * Semua geometri prosedural (Lathe, Tube, elipsoid, Extrude). Kira-kira 30 ribu segitiga, tanpa shadow map.
 */
import {
	ACESFilmicToneMapping,
	SRGBColorSpace,
	WebGLRenderer,
	Scene,
	PerspectiveCamera,
	PMREMGenerator,
	Group,
	LatheGeometry,
	Vector2,
	Vector3,
	SplineCurve,
	MeshPhysicalMaterial,
	MeshStandardMaterial,
	MeshBasicMaterial,
	Mesh,
	CylinderGeometry,
	CatmullRomCurve3,
	TubeGeometry,
	TorusGeometry,
	SphereGeometry,
	Shape,
	ExtrudeGeometry,
	CanvasTexture,
	PlaneGeometry,
	DirectionalLight,
	MathUtils
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/** Pengacak deterministik supaya bentuk selalu sama. */
function rng(seed) {
	let a = seed;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/** Tinggi permukaan gundukan mie pada jarak r dari pusat. */
const mound = (r) => 0.42 + 0.36 * Math.pow(Math.max(0, 1 - (r / 0.95) ** 2), 0.7);

function shadowTexture(inner, outer) {
	const c = document.createElement('canvas');
	c.width = c.height = 128;
	const g = c.getContext('2d');
	const grd = g.createRadialGradient(64, 64, 4, 64, 64, 62);
	grd.addColorStop(0, `rgba(0,0,0,${inner})`);
	grd.addColorStop(0.55, `rgba(0,0,0,${outer})`);
	grd.addColorStop(1, 'rgba(0,0,0,0)');
	g.fillStyle = grd;
	g.fillRect(0, 0, 128, 128);
	const tex = new CanvasTexture(c);
	tex.colorSpace = SRGBColorSpace;
	return tex;
}

export default function createBowlScene(canvas, { context, width, height, dpr, colors }) {
	const renderer = new WebGLRenderer({ canvas, context, antialias: true, alpha: true, powerPreference: 'low-power' });
	// GPU software (SwiftShader, llvmpipe): satu frame statis beresolusi lebih rendah, tanpa loop animasi.
	const dbg = context.getExtension('WEBGL_debug_renderer_info');
	const gpu = dbg ? String(context.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
	const soft = /swiftshader|llvmpipe|software|basic render/i.test(gpu);
	renderer.setPixelRatio(soft ? Math.min(dpr, 1) : dpr);
	renderer.setSize(width, height, false);
	renderer.setClearColor(0x000000, 0);
	renderer.toneMapping = ACESFilmicToneMapping;
	renderer.toneMappingExposure = 0.9;
	renderer.outputColorSpace = SRGBColorSpace;

	const scene = new Scene();
	const pmrem = new PMREMGenerator(renderer);
	const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04, 0.1, 100, { size: 128 }).texture;
	scene.environment = envTex;

	const camera = new PerspectiveCamera(28, width / height, 0.1, 50);
	camera.position.set(0, 3.1, 6.1);
	camera.lookAt(0, 0.4, 0);

	const key = new DirectionalLight(0xfff1dc, 2.4);
	key.position.set(-3.2, 5, 3.5);
	const rim = new DirectionalLight(0xff9a55, 1.6);
	rim.position.set(3.5, 2.2, -4);
	scene.add(key, rim);

	const disposables = [];
	const track = (o) => {
		disposables.push(o);
		return o;
	};

	const root = new Group();
	scene.add(root);
	const spin = new Group();
	root.add(spin);

	// Bayangan lembut di bawah alas
	const floorShadow = new Mesh(
		track(new PlaneGeometry(3.4, 3.4)),
		track(new MeshBasicMaterial({ map: track(shadowTexture(0.5, 0.22)), transparent: true, depthWrite: false }))
	);
	floorShadow.rotation.x = -Math.PI / 2;
	floorShadow.position.y = -0.09;
	root.add(floorShadow);

	// Alas baja bundar
	const steel = track(new MeshStandardMaterial({ color: 0x77736c, metalness: 0.85, roughness: 0.4 }));
	const plate = new Mesh(track(new CylinderGeometry(1.2, 1.24, 0.09, 96, 1)), steel);
	plate.position.y = -0.045;
	spin.add(plate);
	const bandMat = track(new MeshStandardMaterial({ color: colors.primary, roughness: 0.45, metalness: 0.1 }));
	const plateRing = new Mesh(track(new TorusGeometry(1.22, 0.022, 10, 120)), bandMat);
	plateRing.rotation.x = Math.PI / 2;
	plateRing.position.y = -0.005;
	spin.add(plateRing);
	const dish = new Mesh(track(new CylinderGeometry(1.06, 1.1, 0.012, 96, 1)), track(new MeshStandardMaterial({ color: 0x9d9a94, metalness: 0.9, roughness: 0.5 })));
	dish.position.y = 0.002;
	spin.add(dish);

	// Mangkuk keramik (Lathe dari profil luar ke dalam)
	const profile = new SplineCurve(
		[
			[0.0, 0.0],
			[0.3, 0.0],
			[0.39, 0.012],
			[0.41, 0.045],
			[0.43, 0.085],
			[0.52, 0.13],
			[0.72, 0.26],
			[0.9, 0.42],
			[0.99, 0.57],
			[1.015, 0.625],
			[1.0, 0.648],
			[0.975, 0.652],
			[0.95, 0.63],
			[0.9, 0.52],
			[0.78, 0.37],
			[0.6, 0.24],
			[0.4, 0.17],
			[0.0, 0.15]
		].map(([x, y]) => new Vector2(x, y))
	).getPoints(110);
	const ceramic = track(soft ? new MeshStandardMaterial({ color: 0xf6f1e8, roughness: 0.22, metalness: 0 }) : new MeshPhysicalMaterial({ color: 0xf6f1e8, roughness: 0.3, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08 }));
	const bowl = new Mesh(track(new LatheGeometry(profile, 96)), ceramic);
	bowl.position.y = 0.012;
	spin.add(bowl);
	// Dua pita di badan mangkuk (garis oranye dan garis tipis)
	[
		[0.5, 0.955, 0.016],
		[0.43, 0.925, 0.008]
	].forEach(([y, r, tube], i) => {
		const m = new Mesh(track(new TorusGeometry(r, tube, 8, 128)), i === 0 ? bandMat : track(new MeshStandardMaterial({ color: 0x2b2420, roughness: 0.5 })));
		m.rotation.x = Math.PI / 2;
		m.position.y = y + 0.012;
		spin.add(m);
	});

	const food = new Group();
	food.position.y = 0.012;
	spin.add(food);

	// Kuah kaldu di sela mie dan dinding mangkuk
	const broth = new Mesh(track(new CylinderGeometry(0.87, 0.87, 0.01, 72, 1)), track(new MeshStandardMaterial({ color: 0xa5601c, roughness: 0.1, metalness: 0 })));
	broth.position.y = 0.5;
	food.add(broth);

	// Mie: untaian tabung mengikuti permukaan gundukan
	const rand = rng(7);
	const noodleMats = [0xf3c653, 0xeab94a, 0xe2a83f].map((c) => track(new MeshStandardMaterial({ color: c, roughness: 0.5, metalness: 0 })));
	for (let i = 0; i < 40; i++) {
		const pts = [];
		const a0 = rand() * Math.PI * 2;
		const turns = 1.2 + rand() * 1.4;
		const dir = rand() > 0.5 ? 1 : -1;
		const r0 = 0.5 + rand() * 0.26;
		const r1 = 0.05 + rand() * 0.28;
		const n = 34;
		for (let k = 0; k <= n; k++) {
			const s = k / n;
			const r = MathUtils.lerp(r0, r1, s) + Math.sin(s * 17 + i) * 0.05;
			const th = a0 + dir * s * turns * Math.PI * 2;
			const y = mound(Math.min(0.92, Math.abs(r))) + 0.01 + Math.sin(s * 21 + i * 2) * 0.032 + (i % 3) * 0.014;
			pts.push(new Vector3(r * Math.cos(th), y, r * Math.sin(th)));
		}
		const geo = track(new TubeGeometry(new CatmullRomCurve3(pts), 90, 0.024, 6, false));
		food.add(new Mesh(geo, noodleMats[i % 3]));
	}

	// Irisan ayam berglasir kecap: elipsoid pipih bergelombang, disusun mengipas di satu sisi
	const chickenMats = [0x7c3f1a, 0x93511f, 0x6b3416].map((c) => track(new MeshStandardMaterial({ color: c, roughness: 0.3, metalness: 0.05 })));
	const edgeMat = track(new MeshStandardMaterial({ color: 0xe8cf9e, roughness: 0.6 }));
	const sliceGeo = (seed) => {
		const g = new SphereGeometry(1, 22, 14);
		const rr = rng(seed);
		const ph = [rr() * 6, rr() * 6, rr() * 6];
		const pos = g.attributes.position;
		for (let k = 0; k < pos.count; k++) {
			const x = pos.getX(k);
			const y = pos.getY(k);
			const z = pos.getZ(k);
			const f = 1 + 0.12 * Math.sin(x * 3 + ph[0]) * Math.cos(z * 3 + ph[1]) + 0.06 * Math.sin(y * 5 + ph[2]);
			pos.setXYZ(k, x * f, y * (1 + 0.15 * Math.sin(x * 4 + ph[1])), z * f);
		}
		g.computeVertexNormals();
		return track(g);
	};
	for (let k = 0; k < 7; k++) {
		const th = -0.9 + k * 0.5;
		const rr = 0.34 + (k % 2) * 0.14;
		const slice = new Group();
		const top = new Mesh(sliceGeo(11 + k), chickenMats[k % 3]);
		top.scale.set(0.27, 0.05, 0.16);
		const edge = new Mesh(sliceGeo(31 + k), edgeMat);
		edge.scale.set(0.265, 0.036, 0.155);
		edge.position.y = -0.03;
		slice.add(edge, top);
		slice.position.set(rr * Math.cos(th), mound(rr) + 0.07 + (k % 2) * 0.03, rr * Math.sin(th));
		slice.rotation.set(0.1, -th + 1.57 + (rand() - 0.5) * 0.3, 0.45);
		food.add(slice);
	}

	// Sawi hijau (cakram pipih melengkung) dan irisan daun bawang
	const leafMat = track(new MeshStandardMaterial({ color: 0x5c9a34, roughness: 0.5, side: 2 }));
	const leafGeo = track(new SphereGeometry(0.15, 14, 8));
	for (let k = 0; k < 5; k++) {
		const th = k * 1.26 + 0.4;
		const rr = 0.33 + (k % 2) * 0.22;
		const m = new Mesh(leafGeo, leafMat);
		m.scale.set(1.2, 0.16, 0.6);
		m.position.set(rr * Math.cos(th), mound(rr) + 0.085, rr * Math.sin(th));
		m.rotation.set(0.15, -th + 0.5, 0.2);
		food.add(m);
	}
	const onionMat = track(new MeshStandardMaterial({ color: 0xbfe07a, roughness: 0.45 }));
	const onionGeo = track(new TorusGeometry(0.034, 0.011, 6, 14));
	for (let k = 0; k < 18; k++) {
		const th = rand() * Math.PI * 2;
		const rr = Math.sqrt(rand()) * 0.62;
		const m = new Mesh(onionGeo, onionMat);
		m.position.set(rr * Math.cos(th), mound(rr) + 0.11 + rand() * 0.02, rr * Math.sin(th));
		m.rotation.set(Math.PI / 2 + (rand() - 0.5) * 0.7, rand() * 3, 0);
		food.add(m);
	}

	// Pangsit goreng bersandar di tepi mangkuk
	const tri = new Shape();
	tri.moveTo(-0.2, -0.15);
	tri.quadraticCurveTo(0, -0.2, 0.2, -0.15);
	tri.quadraticCurveTo(0.24, 0.0, 0, 0.2);
	tri.quadraticCurveTo(-0.24, 0.0, -0.2, -0.15);
	const wonton = new Mesh(
		track(new ExtrudeGeometry(tri, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 4, curveSegments: 12 })),
		track(new MeshStandardMaterial({ color: 0xd98a2b, roughness: 0.55 }))
	);
	wonton.position.set(-0.58, 0.8, -0.5);
	wonton.rotation.set(-0.9, 0.7, 0.25);
	food.add(wonton);
	const wonton2 = wonton.clone();
	wonton2.position.set(-0.28, 0.86, -0.7);
	wonton2.rotation.set(-1.05, 0.2, -0.3);
	wonton2.scale.setScalar(0.9);
	food.add(wonton2);

	// Sepasang sumpit: ujung bertumpu di alas, bersandar di tepi depan mangkuk (diam, tidak ikut berputar)
	const woodMat = track(new MeshStandardMaterial({ color: 0x9a6a30, roughness: 0.5 }));
	const stickGeo = track(new CylinderGeometry(0.02, 0.013, 2.8, 12));
	const tip = new Vector3(-0.2, 0.05, 1.12);
	const tail = new Vector3(1.5, 1.36, 0.75);
	[0, 1].forEach((i) => {
		const s = new Mesh(stickGeo, woodMat);
		const off = new Vector3(0.0, 0.0, -0.075).multiplyScalar(i);
		const dir = tail.clone().sub(tip);
		s.position.copy(tip.clone().add(tail).multiplyScalar(0.5).add(off));
		s.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), dir.clone().normalize().negate());
		root.add(s);
	});

	// Bayangan kontak mangkuk
	const contact = new Mesh(
		track(new PlaneGeometry(2.7, 2.7)),
		track(new MeshBasicMaterial({ map: track(shadowTexture(0.55, 0.3)), transparent: true, depthWrite: false }))
	);
	contact.rotation.x = -Math.PI / 2;
	contact.position.y = 0.016;
	spin.add(contact);

	let last = 0;
	let slow = 0;
	let level = 0;
	let dirty = true;
	let rotY = -0.5;
	let tx = 0;
	let ty = 0;
	let px = 0;
	let py = 0;
	let desktop = true;
	let aspect = width / height;
	let curW = width;

	function layout() {
		desktop = curW >= 1024;
		camera.aspect = aspect;
		const dist = Math.hypot(camera.position.y - 0.4, camera.position.z);
		const H = 2 * dist * Math.tan(MathUtils.degToRad(camera.fov / 2));
		const W = H * aspect;
		if (desktop) {
			const s = (H * 0.98) / 2.6;
			root.scale.setScalar(s);
			root.position.set(W * 0.33, -H * 0.06, 0);
		} else {
			const s = Math.min((W * 0.86) / 2.6, (H * 0.9) / 2.6);
			root.scale.setScalar(s);
			root.position.set(0, -H * 0.16, 0);
		}
		camera.updateProjectionMatrix();
	}
	layout();

	const lightness = (c) => (((c >> 16) & 255) * 0.299 + ((c >> 8) & 255) * 0.587 + (c & 255) * 0.114) / 255;
	function setColors(c) {
		dirty = true;
		bandMat.color.setHex(c.primary);
		rim.color.setHex(c.primary);
		const dark = lightness(c.page) < 0.4;
		scene.environmentIntensity = dark ? 0.55 : 0.95;
		key.intensity = dark ? 1.7 : 2.4;
		rim.intensity = dark ? 2.2 : 1.5;
		floorShadow.material.opacity = dark ? 0.9 : 0.8;
	}
	setColors(colors);

	// Kualitas adaptif: bila perangkat lambat (selang antar frame panjang), turunkan resolusi, lalu bekukan gerak.
	return {
		render(time) {
			if (last) {
				const dt = time - last;
				slow = dt > 0.09 ? slow + 1 : Math.max(0, slow - 1);
				if (slow >= 5 && level < 2) {
					level++;
					slow = 0;
					renderer.setPixelRatio(level === 1 ? Math.min(dpr, 0.6) : 0.5);
					renderer.setSize(canvas.clientWidth || width, canvas.clientHeight || height, false);
					dirty = true;
				}
			}
			last = time;
			if ((soft || level >= 2) && !dirty) return;
			dirty = false;
			const target = -0.6 + Math.sin(time * 0.25) * 0.3 + tx * 0.4;
			rotY += (target - rotY) * 0.08;
			py += (ty * 0.1 - py) * 0.08;
			spin.rotation.y = rotY;
			root.rotation.x = py;
			root.rotation.z = -0.05;
			renderer.render(scene, camera);
		},
		resize(w, h) {
			if (!w || !h) return;
			aspect = w / h;
			curW = w;
			dirty = true;
			renderer.setSize(w, h, false);
			layout();
		},
		setColors,
		pointer(x, y) {
			tx = x;
			ty = y;
		},
		dispose() {
			disposables.forEach((d) => d.dispose?.());
			envTex.dispose();
			pmrem.dispose();
			renderer.dispose();
		}
	};
}
