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
    var rotationAxis = host.getAttribute("data-rotation-axis") === "z" ? "z" : "y";
    var autoRotate = host.getAttribute("data-auto-rotate") !== "false";
    var lookAtPointer = host.getAttribute("data-look-at-pointer") === "true";
    var scrollRotate = host.getAttribute("data-scroll-rotate") === "true";
    var scrollRotationOffset = 0;
    var modelScale = Number(host.getAttribute("data-model-scale")) || 1.65;
    var modelColor = host.getAttribute("data-model-color");
    var loaded = false;
    var dragging = false;
    var intersecting = false;
    var animationFrame = 0;
    var lastFrameTime = null;
    var lastPointerX = 0;
    var lastPointerY = 0;
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function render() {
      var width = host.clientWidth;
      var height = host.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (loaded) renderer.render(scene, camera);
    }

    function updateScrollRotation() {
      if (!scrollRotate || !loaded || reducedMotion) return;
      modelRoot.rotation.y = window.scrollY * 0.006 + scrollRotationOffset;
      renderer.render(scene, camera);
    }

    function rotate(timestamp) {
      animationFrame = 0;
      if (!loaded || !intersecting || document.hidden || reducedMotion) {
        lastFrameTime = null;
        return;
      }
      if (lastFrameTime !== null && !dragging && autoRotate) {
        modelRoot.rotation[rotationAxis] += (timestamp - lastFrameTime) * 0.000228;
      }
      lastFrameTime = timestamp;
      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(rotate);
    }

    function startAnimation() {
      if (autoRotate && !reducedMotion && loaded && intersecting && !document.hidden && !animationFrame) {
        animationFrame = window.requestAnimationFrame(rotate);
      }
    }

    function stopAnimation() {
      lastFrameTime = null;
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    }

    function setPopped(active) {
      if (!reducedMotion) host.classList.toggle("is-popped", active);
    }

    if (lookAtPointer) {
      window.addEventListener("pointermove", function (event) {
        if (!loaded || dragging || reducedMotion || event.pointerType === "touch") return;
        modelRoot.rotation.y = (event.clientX / window.innerWidth - 0.5) * 0.8;
        modelRoot.rotation.x = -0.08 + (event.clientY / window.innerHeight - 0.5) * 0.36;
        renderer.render(scene, camera);
      });
    }

    function endDrag(event) {
      if (!dragging) return;
      dragging = false;
      host.classList.remove("is-dragging");
      if (host.hasPointerCapture && host.hasPointerCapture(event.pointerId)) {
        host.releasePointerCapture(event.pointerId);
      }
      startAnimation();
    }

    host.addEventListener("pointerenter", function () { setPopped(true); });
    host.addEventListener("pointerleave", function () { setPopped(false); });
    host.addEventListener("pointerdown", function (event) {
      if (lookAtPointer) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      dragging = true;
      lastPointerX = event.clientX;
      lastPointerY = event.clientY;
      host.classList.add("is-dragging");
      stopAnimation();
      if (host.setPointerCapture) host.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    host.addEventListener("pointermove", function (event) {
      if (!dragging) return;
      var deltaX = (event.clientX - lastPointerX) * 0.01;
      modelRoot.rotation[rotationAxis] += deltaX;
      if (scrollRotate && rotationAxis === "y") scrollRotationOffset += deltaX;
      if (rotationAxis !== "z") {
        modelRoot.rotation.x = THREE.MathUtils.clamp(
          modelRoot.rotation.x + (event.clientY - lastPointerY) * 0.01,
          -1.35,
          1.35
        );
      }
      lastPointerX = event.clientX;
      lastPointerY = event.clientY;
      if (loaded) renderer.render(scene, camera);
    });
    host.addEventListener("pointerup", endDrag);
    host.addEventListener("pointercancel", endDrag);
    host.addEventListener("keydown", function (event) {
      var step = 0.12;
      if (rotationAxis === "z") {
        if (event.key === "ArrowLeft" || event.key === "ArrowDown") modelRoot.rotation.z -= step;
        else if (event.key === "ArrowRight" || event.key === "ArrowUp") modelRoot.rotation.z += step;
        else return;
      } else {
        if (event.key === "ArrowLeft") {
          modelRoot.rotation.y -= step;
          if (scrollRotate) scrollRotationOffset -= step;
        } else if (event.key === "ArrowRight") {
          modelRoot.rotation.y += step;
          if (scrollRotate) scrollRotationOffset += step;
        } else if (event.key === "ArrowUp") modelRoot.rotation.x = Math.max(-1.35, modelRoot.rotation.x - step);
        else if (event.key === "ArrowDown") modelRoot.rotation.x = Math.min(1.35, modelRoot.rotation.x + step);
        else return;
      }
      event.preventDefault();
      if (loaded) renderer.render(scene, camera);
    });
    var triggerSelector = host.getAttribute("data-rotate-trigger");
    if (triggerSelector) {
      document.querySelectorAll(triggerSelector).forEach(function (trigger) {
        trigger.addEventListener("pointerenter", function () { setPopped(true); });
        trigger.addEventListener("pointerleave", function () { setPopped(false); });
        trigger.addEventListener("focus", function () { setPopped(true); });
        trigger.addEventListener("blur", function () { setPopped(false); });
      });
    }

    if (window.ResizeObserver) {
      new ResizeObserver(render).observe(host);
    } else {
      window.addEventListener("resize", render);
    }
    if (window.IntersectionObserver) {
      var visibilityObserver = new IntersectionObserver(function (entries) {
        intersecting = entries[0].isIntersecting;
        if (intersecting) startAnimation();
        else stopAnimation();
      });
      visibilityObserver.observe(host);
    } else {
      intersecting = true;
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stopAnimation();
      else startAnimation();
    });
    if (scrollRotate) window.addEventListener("scroll", updateScrollRotation, { passive: true });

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
        model.scale.setScalar(modelScale / largestSide);
        if (modelColor) {
          model.traverse(function (node) {
            if (!node.isMesh) return;
            var materials = Array.isArray(node.material) ? node.material : [node.material];
            var coloredMaterials = materials.map(function (material) {
              var coloredMaterial = material.clone();
              if (coloredMaterial.color) coloredMaterial.color.set(modelColor);
              return coloredMaterial;
            });
            node.material = Array.isArray(node.material) ? coloredMaterials : coloredMaterials[0];
          });
        }
        modelRoot.add(model);
        loaded = true;
        host.classList.add("is-loaded");
        render();
        updateScrollRotation();
        startAnimation();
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
