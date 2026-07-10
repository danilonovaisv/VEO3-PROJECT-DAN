const fs = require('fs');

async function testApi() {
  const payload = {
    scenes: [
      {
        id: 1,
        prompt: "A complete vertical 9:16 mosaic of colorful friendship memories featuring the same two stylized 3D animated men defined in the character consistency lock fills the screen, with every panel preserving the exact subjects, outfits, props, background colors and composition shown in the uploaded anchor frames. The characters interact fluidly across the memory panels: they pull objects forcefully, gesture rapidly, and laugh heavily, physically reacting to one another with weight and momentum. Smooth slow dolly-in camera movement towards the center of the collage. Soft golden highlights glide across the mosaic, faint floating dust particles catch the light and the colorful backgrounds retain their clean polished gradients. Use premium animated-film lighting, shallow depth of field and calm emotional pacing, with quiet room ambience and barely audible fabric movement. No dialogue, no singing and absolutely no text or letter-like imagery anywhere in the frame.",
        duration_seconds: 4
      }
    ]
  };

  try {
    const response = await fetch('http://localhost:3000/api/veo3', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let done = false;

    console.log("Started receiving stream...");
    while (!done) {
      const { value, done: doneReading } = await reader.read();
      done = doneReading;
      if (value) {
        console.log(decoder.decode(value));
      }
    }
    console.log("Stream completed.");
  } catch (error) {
    console.error("Error:", error);
  }
}

testApi();
