(function () {
  function initializeModel(host) {
    if (host.getAttribute("data-model-initialized")) return;
    host.setAttribute("data-model-initialized", "true");

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (error) {
      host.setAttribute("data-model-error", "true");
      console.error("Could not initialize the 3D preview.", error);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xffffff, 0x555555, 1.4));
    var keyLight = new THREE.DirectionalLight(0xffffff, 2);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);
    var fillLight = new THREE.DirectionalLight(0xffffff, 1);
    fillLight.position.set(-4, 1, 2);
    scene.add(fillLight);

    var camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 4.2);
    var modelRoot = new THREE.Group();
    modelRoot.rotation.x = -0.08;
    scene.add(modelRoot);
    var loaded = false;
    var rotating = false;
    var animationFrame = 0;

    function render() {
      var width = host.clientWidth;
      var height = host.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (loaded) renderer.render(scene, camera);
    }

    function rotate() {
      if (!rotating || !loaded) {
        animationFrame = 0;
        return;
      }
      modelRoot.rotation.y += 0.018;
      modelRoot.rotation.x += 0.001;
      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(rotate);
    }

    function startRotation() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      rotating = true;
      host.classList.add("is-popped");
      if (!animationFrame && loaded) animationFrame = window.requestAnimationFrame(rotate);
    }

    function stopRotation() {
      rotating = false;
      host.classList.remove("is-popped");
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
      if (loaded) renderer.render(scene, camera);
    }

    host.addEventListener("pointerenter", startRotation);
    host.addEventListener("pointerleave", stopRotation);
    var triggerSelector = host.getAttribute("data-rotate-trigger");
    if (triggerSelector) {
      document.querySelectorAll(triggerSelector).forEach(function (trigger) {
        trigger.addEventListener("pointerenter", startRotation);
        trigger.addEventListener("pointerleave", stopRotation);
        trigger.addEventListener("focus", startRotation);
        trigger.addEventListener("blur", stopRotation);
      });
    }

    if (window.ResizeObserver) {
      new ResizeObserver(render).observe(host);
    } else {
      window.addEventListener("resize", render);
    }

    new THREE.GLTFLoader().load(
      host.getAttribute("data-model-src"),
      function (gltf) {
        var model = gltf.scene;
        var bounds = new THREE.Box3().setFromObject(model);
        var size = bounds.getSize(new THREE.Vector3());
        var center = bounds.getCenter(new THREE.Vector3());
        var largestSide = Math.max(size.x, size.y, size.z);
        if (!largestSide) {
          host.setAttribute("data-model-error", "true");
          console.error("The 3D preview has no visible geometry:", host.getAttribute("data-model-src"));
          return;
        }
        model.position.sub(center);
        model.scale.setScalar(1.65 / largestSide);
        modelRoot.add(model);
        loaded = true;
        host.classList.add("is-loaded");
        render();
        if (rotating) startRotation();
      },
      undefined,
      function (error) {
        host.setAttribute("data-model-error", "true");
        console.error("Could not load the 3D preview:", host.getAttribute("data-model-src"), error);
      }
    );
  }

  window.initHoverModels = function () {
    if (!window.THREE || !window.THREE.GLTFLoader) {
      console.error("3D previews need Three.js and GLTFLoader.");
      return;
    }
    var hosts = Array.prototype.slice.call(document.querySelectorAll(".model-viewer[data-model-src]"));
    if (!hosts.length) return;
    if (!window.IntersectionObserver) {
      hosts.forEach(initializeModel);
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        initializeModel(entry.target);
      });
    }, { rootMargin: "160px" });
    hosts.forEach(function (host) { observer.observe(host); });
  };
})();
