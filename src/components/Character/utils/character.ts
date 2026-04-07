import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = async (): Promise<GLTF | null> => {
    try {
      const encryptedBlob = await decryptFile(
        "/models/character.enc?v=2",
        "MyCharacter12"
      );
      const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

      const gltf = await new Promise<GLTF>((resolve, reject) => {
        loader.load(
          blobUrl,
          (loaded) => resolve(loaded),
          undefined,
          (error) => reject(error)
        );
      });

      URL.revokeObjectURL(blobUrl);

      const character = gltf.scene;
      await renderer.compileAsync(character, camera, scene);

      character.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        const mesh = child as THREE.Mesh;

        // Theme tint (kept subtle to preserve original materials)
        if (!Array.isArray(mesh.material) && mesh.material) {
          if (mesh.name === "BODY.SHIRT") {
            const newMat = mesh.material.clone() as THREE.MeshStandardMaterial;
            newMat.color = new THREE.Color("#0b1220");
            mesh.material = newMat;
          } else if (mesh.name === "Pant") {
            const newMat = mesh.material.clone() as THREE.MeshStandardMaterial;
            newMat.color = new THREE.Color("#050810");
            mesh.material = newMat;
          }
        }

        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.frustumCulled = true;
      });

      setCharTimeline(character, camera);
      setAllTimeline();
      character.getObjectByName("footR")!.position.y = 3.36;
      character.getObjectByName("footL")!.position.y = 3.36;

      dracoLoader.dispose();
      return gltf;
    } catch (error) {
      console.error("Error loading GLTF model:", error);
      return null;
    }
  };

  return { loadCharacter };
};

export default setCharacter;
