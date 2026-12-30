import {pipeline,env} from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js'
env.allowLocalModels=false
env.backends.onnx.wasm.wasmPaths='https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/'
env.backends.onnx.wasm.numThreads=1
let model
onmessage=async ({data})=>{
  try{
    if(!model){
      model=await pipeline('text-generation','onnx-community/Qwen2.5-0.5B-Instruct',{
        revision:'22942cb7d7ba4cc81bb4673549ca4d4614469b5e',
        dtype:'int8',device:'wasm',
        progress_callback:e=>{
          if(e.status==='progress'&&e.file.endsWith('.onnx')&&Number.isFinite(e.progress))
            postMessage({progress:Math.round(e.progress)})
        }
      })
      postMessage({ready:true})
      return
    }
    const out=await model(data.messages,{max_new_tokens:88,repetition_penalty:1.0,do_sample:false,return_full_text:false})
    const text=out[0].generated_text
    const answer=typeof text==='string'?text:text.at(-1).content
    if(!answer.trim())throw Error()
    postMessage({answer})
  }catch{postMessage({error:true})}
}
