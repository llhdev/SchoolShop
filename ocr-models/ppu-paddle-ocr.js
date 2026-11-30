var vh=Object.defineProperty;var He=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,i)=>(typeof require<"u"?require:t)[i]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var xh=(e,t)=>{for(var i in t)vh(e,i,{get:t[i],enumerable:!0})};var G="https://huggingface.co/snowfluke/ppu-paddle-ocr-models/resolve/main",ae="https://huggingface.co/snowfluke/ppu-paddle-ocr-models/resolve/main",Bi=`${G}/correction/UVDoc_grid.onnx`,Ih="https://github.com/PT-Perkasa-Pilar-Utama/ppu-paddle-ocr-models/raw/main";function Xn(e){let t=globalThis.process?.env?.PPU_PADDLE_OCR_MODEL_MIRROR;return!t||t==="0"||t==="false"||!e.startsWith(G)?null:Ih+e.slice(G.length)}var Zn={detection:`${G}/detection/ort/PP-OCRv6_small_det.ort`,recognition:`${G}/recognition/ort/PP-OCRv6_small_rec.ort`,charactersDictionary:`${ae}/recognition/ppocrv6_dict.txt`},Qn={detection:`${G}/detection/ort/PP-OCRv6_medium_det.ort`,recognition:`${G}/recognition/ort/PP-OCRv6_medium_rec.ort`,charactersDictionary:`${ae}/recognition/ppocrv6_dict.txt`},Di={detection:`${G}/detection/ort/PP-OCRv6_tiny_det.ort`,recognition:`${G}/recognition/ort/PP-OCRv6_tiny_rec.ort`,charactersDictionary:`${ae}/recognition/ppocrv6_tiny_dict.txt`},Yn={detection:`${G}/detection/PP-OCRv5_mobile_det_infer.ort`,recognition:`${G}/recognition/multi/en/v5/en_PP-OCRv5_mobile_rec_infer.ort`,charactersDictionary:`${ae}/recognition/multi/en/v5/ppocrv5_en_dict.txt`},Jn={detection:`${G}/detection/PP-OCRv5_mobile_det_infer.ort`,recognition:`${G}/recognition/multi/en/v5/en_PP-OCRv5_mobile_rec_infer_int8.ort`,charactersDictionary:`${ae}/recognition/multi/en/v5/ppocrv5_en_dict.txt`},ea={detection:`${G}/detection/PP-OCRv5_server_det_infer.onnx`,recognition:`${G}/recognition/PP-OCRv5_server_rec_infer.onnx`,charactersDictionary:`${ae}/recognition/ppocrv5_dict.txt`},ta={detection:`${G}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${G}/recognition/PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${ae}/recognition/ppocrv5_dict.txt`},ia={detection:`${G}/detection/PP-OCRv5_server_det_infer.onnx`,recognition:`${G}/recognition/PP-OCRv5_server_rec_infer.onnx`,charactersDictionary:`${ae}/recognition/ppocrv5_dict.txt`},ra={detection:`${G}/detection/PP-OCRv4_mobile_det_infer.onnx`,recognition:`${G}/recognition/multi/en/v4/en_PP-OCRv4_mobile_rec_infer.onnx`,charactersDictionary:`${ae}/recognition/multi/en/v4/en_dict.txt`},na={detection:`${G}/detection/PP-OCRv4_mobile_det_infer.onnx`,recognition:`${G}/recognition/PP-OCRv4_mobile_rec_infer.onnx`,charactersDictionary:`${ae}/recognition/ppocrv4_dict.txt`},aa={detection:`${G}/detection/PP-OCRv4_server_det_infer.onnx`,recognition:`${G}/recognition/PP-OCRv4_server_rec_infer.onnx`,charactersDictionary:`${ae}/recognition/ppocrv4_dict.txt`},sa={detection:`${G}/detection/PP-OCRv4_server_det_infer.onnx`,recognition:`${G}/recognition/PP-OCRv4_server_rec_doc_infer.onnx`,charactersDictionary:`${ae}/recognition/ppocrv4_doc_dict.txt`},oa={detection:`${G}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${G}/recognition/PP-OCRv3_mobile_rec_infer.onnx`,charactersDictionary:`${ae}/recognition/ppocrv3_dict.txt`},la={detection:`${G}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${G}/recognition/multi/japan/v3/japan_PP-OCRv3_mobile_rec_infer.onnx`,charactersDictionary:`${ae}/recognition/multi/japan/v3/japan_dict.txt`},ua={detection:`${G}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${G}/recognition/multi/arabic/v5/arabic_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${ae}/recognition/multi/arabic/v5/ppocrv5_arabic_dict.txt`},da={detection:`${G}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${G}/recognition/multi/cyrillic/v5/cyrillic_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${ae}/recognition/multi/cyrillic/v5/ppocrv5_cyrillic_dict.txt`},pa={detection:`${G}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${G}/recognition/multi/devanagari/v5/devanagari_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${ae}/recognition/multi/devanagari/v5/ppocrv5_devanagari_dict.txt`},ca={detection:`${G}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${G}/recognition/multi/el/v5/el_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${ae}/recognition/multi/el/v5/ppocrv5_el_dict.txt`},ha={detection:`${G}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${G}/recognition/multi/eslav/v5/eslav_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${ae}/recognition/multi/eslav/v5/ppocrv5_eslav_dict.txt`},fa={detection:`${G}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${G}/recognition/multi/korean/v5/korean_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${ae}/recognition/multi/korean/v5/ppocrv5_korean_dict.txt`},ma={detection:`${G}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${G}/recognition/multi/latin/v5/latin_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${ae}/recognition/multi/latin/v5/ppocrv5_latin_dict.txt`},ga={detection:`${G}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${G}/recognition/multi/ta/v5/ta_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${ae}/recognition/multi/ta/v5/ppocrv5_ta_dict.txt`},_a={detection:`${G}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${G}/recognition/multi/te/v5/te_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${ae}/recognition/multi/te/v5/ppocrv5_te_dict.txt`},ya={detection:`${G}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${G}/recognition/multi/th/v5/th_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${ae}/recognition/multi/th/v5/ppocrv5_th_dict.txt`},wa=Di,De=wa,Sh={"v6-small":Zn,"v6-medium":Qn,"v6-tiny":Di,"v5-en-mobile":Yn,"v5-en-mobile-int8":Jn,"v5-en-server":ea,"v5-mobile":ta,"v5-server":ia,"v5-arabic-mobile":ua,"v5-cyrillic-mobile":da,"v5-devanagari-mobile":pa,"v5-greek-mobile":ca,"v5-eslav-mobile":ha,"v5-korean-mobile":fa,"v5-latin-mobile":ma,"v5-tamil-mobile":ga,"v5-telugu-mobile":_a,"v5-thai-mobile":ya,"v4-en-mobile":ra,"v4-mobile":na,"v4-server":aa,"v4-server-doc":sa,"v3-mobile":oa,"v3-japanese-mobile":la};var Lt={};xh(Lt,{InferenceSession:()=>Zr,TRACE:()=>Pt,TRACE_EVENT_BEGIN:()=>Le,TRACE_EVENT_END:()=>Ve,TRACE_FUNC_BEGIN:()=>ze,TRACE_FUNC_END:()=>be,Tensor:()=>Ce,default:()=>Ff,env:()=>J,registerBackend:()=>et});var Kr=Object.defineProperty,Th=Object.getOwnPropertyDescriptor,Eh=Object.getOwnPropertyNames,kh=Object.prototype.hasOwnProperty,Ch=(e=>typeof He<"u"?He:typeof Proxy<"u"?new Proxy(e,{get:(t,i)=>(typeof He<"u"?He:t)[i]}):e)(function(e){if(typeof He<"u")return He.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),z=(e,t)=>()=>(e&&(t=e(e=0)),t),Ut=(e,t)=>{for(var i in t)Kr(e,i,{get:t[i],enumerable:!0})},zh=(e,t,i,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of Eh(t))!kh.call(e,n)&&n!==i&&Kr(e,n,{get:()=>t[n],enumerable:!(r=Th(t,n))||r.enumerable});return e},yi=e=>zh(Kr({},"__esModule",{value:!0}),e),bt,Pe,et,$a,Jl,eu=z(()=>{"use strict";bt=new Map,Pe=[],et=(e,t,i)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let r=bt.get(e);if(r===void 0)bt.set(e,{backend:t,priority:i});else{if(r.priority>i)return;if(r.priority===i&&r.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${i}`)}if(i>=0){let n=Pe.indexOf(e);n!==-1&&Pe.splice(n,1);for(let a=0;a<Pe.length;a++)if(bt.get(Pe[a]).priority<=i){Pe.splice(a,0,e);return}Pe.push(e)}return}throw new TypeError("not a valid backend")},$a=async e=>{let t=bt.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let i=!!t.initPromise;try{return i||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(r){return i||(t.error=`${r}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},Jl=async e=>{let t=e.executionProviders||[],i=t.map(l=>typeof l=="string"?l:l.name),r=i.length===0?Pe:i,n,a=[],s=new Set;for(let l of r){let u=await $a(l);typeof u=="string"?a.push({name:l,err:u}):(n||(n=u),n===u&&s.add(l))}if(!n)throw new Error(`no available backend found. ERR: ${a.map(l=>`[${l.name}] ${l.err}`).join(", ")}`);for(let{name:l,err:u}of a)i.includes(l)&&console.warn(`removing requested execution provider "${l}" from session options because it is not available: ${u}`);let o=t.filter(l=>s.has(typeof l=="string"?l:l.name));return[n,new Proxy(e,{get:(l,u)=>u==="executionProviders"?o:Reflect.get(l,u)})]}}),Oh=z(()=>{"use strict";eu()}),tu,Ah=z(()=>{"use strict";tu="1.23.2"}),Pi,de,iu=z(()=>{"use strict";Ah(),Pi="warning",de={wasm:{},webgl:{},webgpu:{},versions:{common:tu},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);Pi=e}},get logLevel(){return Pi}},Object.defineProperty(de,"logLevel",{enumerable:!0})}),J,Rh=z(()=>{"use strict";iu(),J=de}),ru,nu,Mh=z(()=>{"use strict";ru=(e,t)=>{let i=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);i.width=e.dims[3],i.height=e.dims[2];let r=i.getContext("2d");if(r!=null){let n,a;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(n=e.dims[2],a=e.dims[3]):(n=e.dims[3],a=e.dims[2]);let s=t?.format!==void 0?t.format:"RGB",o=t?.norm,l,u;o===void 0||o.mean===void 0?l=[255,255,255,255]:typeof o.mean=="number"?l=[o.mean,o.mean,o.mean,o.mean]:(l=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(l[3]=o.mean[3])),o===void 0||o.bias===void 0?u=[0,0,0,0]:typeof o.bias=="number"?u=[o.bias,o.bias,o.bias,o.bias]:(u=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(u[3]=o.bias[3]));let d=a*n,p=0,c=d,f=d*2,h=-1;s==="RGBA"?(p=0,c=d,f=d*2,h=d*3):s==="RGB"?(p=0,c=d,f=d*2):s==="RBG"&&(p=0,f=d,c=d*2);for(let g=0;g<a;g++)for(let y=0;y<n;y++){let _=(e.data[p++]-u[0])*l[0],m=(e.data[c++]-u[1])*l[1],w=(e.data[f++]-u[2])*l[2],$=h===-1?255:(e.data[h++]-u[3])*l[3];r.fillStyle="rgba("+_+","+m+","+w+","+$+")",r.fillRect(y,g,1,1)}if("toDataURL"in i)return i.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},nu=(e,t)=>{let i=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),r;if(i!=null){let n,a,s;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(n=e.dims[2],a=e.dims[1],s=e.dims[3]):(n=e.dims[3],a=e.dims[2],s=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",l=t?.norm,u,d;l===void 0||l.mean===void 0?u=[255,255,255,255]:typeof l.mean=="number"?u=[l.mean,l.mean,l.mean,l.mean]:(u=[l.mean[0],l.mean[1],l.mean[2],255],l.mean[3]!==void 0&&(u[3]=l.mean[3])),l===void 0||l.bias===void 0?d=[0,0,0,0]:typeof l.bias=="number"?d=[l.bias,l.bias,l.bias,l.bias]:(d=[l.bias[0],l.bias[1],l.bias[2],0],l.bias[3]!==void 0&&(d[3]=l.bias[3]));let p=a*n;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let c=4,f=0,h=1,g=2,y=3,_=0,m=p,w=p*2,$=-1;o==="RGBA"?(_=0,m=p,w=p*2,$=p*3):o==="RGB"?(_=0,m=p,w=p*2):o==="RBG"&&(_=0,w=p,m=p*2),r=i.createImageData(n,a);for(let b=0;b<a*n;f+=c,h+=c,g+=c,y+=c,b++)r.data[f]=(e.data[_++]-d[0])*u[0],r.data[h]=(e.data[m++]-d[1])*u[1],r.data[g]=(e.data[w++]-d[2])*u[2],r.data[y]=$===-1?255:(e.data[$++]-d[3])*u[3]}else throw new Error("Can not access image data");return r}}),Zt,au,su,ou,lu,uu,Bh=z(()=>{"use strict";Xr(),Zt=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:i,width:r}=t,n=t.norm??{mean:255,bias:0},a,s;typeof n.mean=="number"?a=[n.mean,n.mean,n.mean,n.mean]:a=[n.mean[0],n.mean[1],n.mean[2],n.mean[3]??255],typeof n.bias=="number"?s=[n.bias,n.bias,n.bias,n.bias]:s=[n.bias[0],n.bias[1],n.bias[2],n.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",l=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",u=i*r,d=l==="RGBA"?new Float32Array(u*4):new Float32Array(u*3),p=4,c=0,f=1,h=2,g=3,y=0,_=u,m=u*2,w=-1;o==="RGB"&&(p=3,c=0,f=1,h=2,g=-1),l==="RGBA"?w=u*3:l==="RBG"?(y=0,m=u,_=u*2):l==="BGR"&&(m=0,_=u,y=u*2);for(let $=0;$<u;$++,c+=p,h+=p,f+=p,g+=p)d[y++]=(e[c]+s[0])/a[0],d[_++]=(e[f]+s[1])/a[1],d[m++]=(e[h]+s[2])/a[2],w!==-1&&g!==-1&&(d[w++]=(e[g]+s[3])/a[3]);return l==="RGBA"?new ye("float32",d,[1,4,i,r]):new ye("float32",d,[1,3,i,r])},au=async(e,t)=>{let i=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,r=typeof ImageData<"u"&&e instanceof ImageData,n=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,a=typeof e=="string",s,o=t??{},l=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},u=d=>typeof HTMLCanvasElement<"u"&&d instanceof HTMLCanvasElement||d instanceof OffscreenCanvas?d.getContext("2d"):null;if(i){let d=l();d.width=e.width,d.height=e.height;let p=u(d);if(p!=null){let c=e.height,f=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(c=t.resizedHeight,f=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=c,o.width=f}else o.tensorFormat="RGBA",o.height=c,o.width=f;p.drawImage(e,0,0),s=p.getImageData(0,0,f,c).data}else throw new Error("Can not access image data")}else if(r){let d,p;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(d=t.resizedHeight,p=t.resizedWidth):(d=e.height,p=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=d,o.width=p,t!==void 0){let c=l();c.width=p,c.height=d;let f=u(c);if(f!=null)f.putImageData(e,0,0),s=f.getImageData(0,0,p,d).data;else throw new Error("Can not access image data")}else s=e.data}else if(n){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let d=l();d.width=e.width,d.height=e.height;let p=u(d);if(p!=null){let c=e.height,f=e.width;return p.drawImage(e,0,0,f,c),s=p.getImageData(0,0,f,c).data,o.height=c,o.width=f,Zt(s,o)}else throw new Error("Can not access image data")}else{if(a)return new Promise((d,p)=>{let c=l(),f=u(c);if(!e||!f)return p();let h=new Image;h.crossOrigin="Anonymous",h.src=e,h.onload=()=>{c.width=h.width,c.height=h.height,f.drawImage(h,0,0,c.width,c.height);let g=f.getImageData(0,0,c.width,c.height);o.height=c.height,o.width=c.width,d(Zt(g.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return Zt(s,o);throw new Error("Input data provided is not supported - aborted tensor creation")},su=(e,t)=>{let{width:i,height:r,download:n,dispose:a}=t,s=[1,r,i,4];return new ye({location:"texture",type:"float32",texture:e,dims:s,download:n,dispose:a})},ou=(e,t)=>{let{dataType:i,dims:r,download:n,dispose:a}=t;return new ye({location:"gpu-buffer",type:i??"float32",gpuBuffer:e,dims:r,download:n,dispose:a})},lu=(e,t)=>{let{dataType:i,dims:r,download:n,dispose:a}=t;return new ye({location:"ml-tensor",type:i??"float32",mlTensor:e,dims:r,download:n,dispose:a})},uu=(e,t,i)=>new ye({location:"cpu-pinned",type:e,data:t,dims:i??[t.length]})}),Qe,At,Ni,du,Dh=z(()=>{"use strict";Qe=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),At=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Ni=!1,du=()=>{if(!Ni){Ni=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,i=globalThis.Float16Array,r=typeof i<"u"&&i.from;e&&(Qe.set("int64",BigInt64Array),At.set(BigInt64Array,"int64")),t&&(Qe.set("uint64",BigUint64Array),At.set(BigUint64Array,"uint64")),r?(Qe.set("float16",i),At.set(i,"float16")):Qe.set("float16",Uint16Array)}}}),pu,cu,Ph=z(()=>{"use strict";Xr(),pu=e=>{let t=1;for(let i=0;i<e.length;i++){let r=e[i];if(typeof r!="number"||!Number.isSafeInteger(r))throw new TypeError(`dims[${i}] must be an integer, got: ${r}`);if(r<0)throw new RangeError(`dims[${i}] must be a non-negative integer, got: ${r}`);t*=r}return t},cu=(e,t)=>{switch(e.location){case"cpu":return new ye(e.type,e.data,t);case"cpu-pinned":return new ye({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new ye({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new ye({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new ye({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),ye,Xr=z(()=>{"use strict";Mh(),Bh(),Dh(),Ph(),ye=class{constructor(e,t,i){du();let r,n;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,r=e.type,n=e.dims,e.location){case"cpu-pinned":{let s=Qe.get(r);if(!s)throw new TypeError(`unsupported type "${r}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(r!=="float32")throw new TypeError(`unsupported type "${r}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(r!=="float32"&&r!=="float16"&&r!=="int32"&&r!=="int64"&&r!=="uint32"&&r!=="uint8"&&r!=="bool"&&r!=="uint4"&&r!=="int4")throw new TypeError(`unsupported type "${r}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(r!=="float32"&&r!=="float16"&&r!=="int32"&&r!=="int64"&&r!=="uint32"&&r!=="uint64"&&r!=="int8"&&r!=="uint8"&&r!=="bool"&&r!=="uint4"&&r!=="int4")throw new TypeError(`unsupported type "${r}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,o;if(typeof e=="string")if(r=e,o=i,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let l=Qe.get(e);if(l===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&l===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${l.name} as data.`);e==="uint64"||e==="int64"?s=l.from(t,BigInt):s=l.from(t)}else if(t instanceof l)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&l!==Uint16Array)s=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${r} tensor's data must be type of ${l}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let l=typeof e[0];if(l==="string")r="string",s=e;else if(l==="boolean")r="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${l}.`)}else if(e instanceof Uint8ClampedArray)r="uint8",s=Uint8Array.from(e);else{let l=At.get(e.constructor);if(l===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);r=l,s=e}if(o===void 0)o=[s.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");n=o,this.cpuData=s,this.dataLocation="cpu"}let a=pu(n);if(this.cpuData&&a!==this.cpuData.length&&!((r==="uint4"||r==="int4")&&Math.ceil(a/2)===this.cpuData.length))throw new Error(`Tensor's size(${a}) does not match data length(${this.cpuData.length}).`);this.type=r,this.dims=n,this.size=a}static async fromImage(e,t){return au(e,t)}static fromTexture(e,t){return su(e,t)}static fromGpuBuffer(e,t){return ou(e,t)}static fromMLTensor(e,t){return lu(e,t)}static fromPinnedBuffer(e,t,i){return uu(e,t,i)}toDataURL(e){return ru(this,e)}toImageData(e){return nu(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return cu(this,e)}}}),Ce,hu=z(()=>{"use strict";Xr(),Ce=ye}),Pt,Ui,ze,be,Le,Ve,fu=z(()=>{"use strict";iu(),Pt=(e,t)=>{(typeof de.trace>"u"?!de.wasm.trace:!de.trace)||console.timeStamp(`${e}::ORT::${t}`)},Ui=(e,t)=>{let i=new Error().stack?.split(/\r\n|\r|\n/g)||[],r=!1;for(let n=0;n<i.length;n++){if(r&&!i[n].includes("TRACE_FUNC")){let a=`FUNC_${e}::${i[n].trim().split(" ")[1]}`;t&&(a+=`::${t}`),Pt("CPU",a);return}i[n].includes("TRACE_FUNC")&&(r=!0)}},ze=e=>{(typeof de.trace>"u"?!de.wasm.trace:!de.trace)||Ui("BEGIN",e)},be=e=>{(typeof de.trace>"u"?!de.wasm.trace:!de.trace)||Ui("END",e)},Le=e=>{(typeof de.trace>"u"?!de.wasm.trace:!de.trace)||console.time(`ORT::${e}`)},Ve=e=>{(typeof de.trace>"u"?!de.wasm.trace:!de.trace)||console.timeEnd(`ORT::${e}`)}}),mu,Nh=z(()=>{"use strict";eu(),hu(),fu(),mu=class gu{constructor(t){this.handler=t}async run(t,i,r){ze(),Le("InferenceSession.run");let n={},a={};if(typeof t!="object"||t===null||t instanceof Ce||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof i=="object"){if(i===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(i instanceof Ce)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(i)){if(i.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let u of i){if(typeof u!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(u)===-1)throw new RangeError(`'fetches' contains invalid output name: ${u}.`);n[u]=null}if(typeof r=="object"&&r!==null)a=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else{let u=!1,d=Object.getOwnPropertyNames(i);for(let p of this.outputNames)if(d.indexOf(p)!==-1){let c=i[p];(c===null||c instanceof Ce)&&(u=!0,s=!1,n[p]=c)}if(u){if(typeof r=="object"&&r!==null)a=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else a=i}}else if(typeof i<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let u of this.inputNames)if(typeof t[u]>"u")throw new Error(`input '${u}' is missing in 'feeds'.`);if(s)for(let u of this.outputNames)n[u]=null;let o=await this.handler.run(t,n,a),l={};for(let u in o)if(Object.hasOwnProperty.call(o,u)){let d=o[u];d instanceof Ce?l[u]=d:l[u]=new Ce(d.type,d.data,d.dims)}return Ve("InferenceSession.run"),be(),l}async release(){return this.handler.dispose()}static async create(t,i,r,n){ze(),Le("InferenceSession.create");let a,s={};if(typeof t=="string"){if(a=t,typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(a=t,typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let d=t,p=0,c=t.byteLength;if(typeof i=="object"&&i!==null)s=i;else if(typeof i=="number"){if(p=i,!Number.isSafeInteger(p))throw new RangeError("'byteOffset' must be an integer.");if(p<0||p>=d.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${d.byteLength}).`);if(c=t.byteLength-p,typeof r=="number"){if(c=r,!Number.isSafeInteger(c))throw new RangeError("'byteLength' must be an integer.");if(c<=0||p+c>d.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${d.byteLength-p}].`);if(typeof n=="object"&&n!==null)s=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(typeof r<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof i<"u")throw new TypeError("'options' must be an object.");a=new Uint8Array(d,p,c)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,l]=await Jl(s),u=await o.createInferenceSessionHandler(a,l);return Ve("InferenceSession.create"),be(),new gu(u)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),Zr,Uh=z(()=>{"use strict";Nh(),Zr=mu}),Lh=z(()=>{"use strict"}),Vh=z(()=>{"use strict"}),qh=z(()=>{"use strict"}),Wh=z(()=>{"use strict"}),_u={};Ut(_u,{InferenceSession:()=>Zr,TRACE:()=>Pt,TRACE_EVENT_BEGIN:()=>Le,TRACE_EVENT_END:()=>Ve,TRACE_FUNC_BEGIN:()=>ze,TRACE_FUNC_END:()=>be,Tensor:()=>Ce,env:()=>J,registerBackend:()=>et});var ve=z(()=>{"use strict";Oh(),Rh(),Uh(),hu(),Lh(),Vh(),fu(),qh(),Wh()}),Qr=z(()=>{"use strict"}),yu={};Ut(yu,{default:()=>wu});var Li,Vi,wu,Gh=z(()=>{"use strict";bc(),nt(),Jr(),Li="ort-wasm-proxy-worker",Vi=globalThis.self?.name===Li,Vi&&(self.onmessage=e=>{let{type:t,in:i}=e.data;try{switch(t){case"init-wasm":en(i.wasm).then(()=>{yn(i).then(()=>{postMessage({type:t})},r=>{postMessage({type:t,err:r})})},r=>{postMessage({type:t,err:r})});break;case"init-ep":{let{epName:r,env:n}=i;wn(n,r).then(()=>{postMessage({type:t})},a=>{postMessage({type:t,err:a})});break}case"copy-from":{let{buffer:r}=i,n=_i(r);postMessage({type:t,out:n});break}case"create":{let{model:r,options:n}=i;$n(r,n).then(a=>{postMessage({type:t,out:a})},a=>{postMessage({type:t,err:a})});break}case"release":bn(i),postMessage({type:t});break;case"run":{let{sessionId:r,inputIndices:n,inputs:a,outputIndices:s,options:o}=i;vn(r,n,a,s,new Array(s.length).fill(null),o).then(l=>{l.some(u=>u[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:l},In([...a,...l]))},l=>{postMessage({type:t,err:l})});break}case"end-profiling":xn(i),postMessage({type:t});break;default:}}catch(r){postMessage({type:t,err:r})}}),wu=Vi?null:e=>new Worker(e??_e,{type:"module",name:Li})}),qi,ba,va,_e,Yr,Qt,xa,Ia,Wi,Sa,Gi,$u,Fi,bu,Jr=z(()=>{"use strict";Qr(),qi=typeof location>"u"?void 0:location.origin,ba=import.meta.url>"file:"&&import.meta.url<"file;",va=()=>{if(ba){let e=URL;return new URL(new e("ort.min.mjs",import.meta.url).href,qi).href}return import.meta.url},_e=va(),Yr=()=>{if(_e&&!_e.startsWith("blob:"))return _e.substring(0,_e.lastIndexOf("/")+1)},Qt=(e,t)=>{try{let i=t??_e;return(i?new URL(e,i):new URL(e)).origin===qi}catch{return!1}},xa=(e,t)=>{let i=t??_e;try{return(i?new URL(e,i):new URL(e)).href}catch{return}},Ia=(e,t)=>`${t??"./"}${e}`,Wi=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Sa=async e=>(await import(e)).default,Gi=(Gh(),yi(yu)).default,$u=async()=>{if(!_e)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Qt(_e))return[void 0,Gi()];let e=await Wi(_e);return[e,Gi(e)]},Fi=void 0,bu=async(e,t,i,r)=>{let n=Fi&&!(e||t);if(n)if(_e)n=Qt(_e);else if(r&&!i)n=!0;else throw new Error("cannot determine the script source URL.");if(n)return[void 0,Fi];{let a="ort-wasm-simd-threaded.jsep.mjs",s=e??xa(a,t),o=i&&s&&!Qt(s,t),l=o?await Wi(s):s??Ia(a,t);return[o?l:void 0,await Sa(l)]}}}),Hi,Yt,vt,ji,Ta,Ea,ka,en,ie,nt=z(()=>{"use strict";Jr(),Yt=!1,vt=!1,ji=!1,Ta=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Ea=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},ka=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},en=async e=>{if(Yt)return Promise.resolve();if(vt)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(ji)throw new Error("previous call to 'initializeWebAssembly()' failed.");vt=!0;let t=e.initTimeout,i=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!ka())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Ea())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let r=Ta();i>1&&!r&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+i+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=i=1);let n=e.wasmPaths,a=typeof n=="string"?n:void 0,s=n?.mjs,o=s?.href??s,l=n?.wasm,u=l?.href??l,d=e.wasmBinary,[p,c]=await bu(o,a,i>1,!!d||!!u),f=!1,h=[];if(t>0&&h.push(new Promise(g=>{setTimeout(()=>{f=!0,g()},t)})),h.push(new Promise((g,y)=>{let _={numThreads:i};if(d)_.wasmBinary=d;else if(u||a)_.locateFile=m=>u??a+m;else if(o&&o.indexOf("blob:")!==0)_.locateFile=m=>new URL(m,o).href;else if(p){let m=Yr();m&&(_.locateFile=w=>m+w)}c(_).then(m=>{vt=!1,Yt=!0,Hi=m,g(),p&&URL.revokeObjectURL(p)},m=>{vt=!1,ji=!0,y(m)})})),await Promise.race(h),f)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},ie=()=>{if(Yt&&Hi)return Hi;throw new Error("WebAssembly is not initialized yet.")}}),ke,pi,ee,tn=z(()=>{"use strict";nt(),ke=(e,t)=>{let i=ie(),r=i.lengthBytesUTF8(e)+1,n=i._malloc(r);return i.stringToUTF8(e,n,r),t.push(n),n},pi=(e,t,i,r)=>{if(typeof e=="object"&&e!==null){if(i.has(e))throw new Error("Circular reference in options");i.add(e)}Object.entries(e).forEach(([n,a])=>{let s=t?t+n:n;if(typeof a=="object")pi(a,s+".",i,r);else if(typeof a=="string"||typeof a=="number")r(s,a.toString());else if(typeof a=="boolean")r(s,a?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof a}`)})},ee=e=>{let t=ie(),i=t.stackSave();try{let r=t.PTR_SIZE,n=t.stackAlloc(2*r);t._OrtGetLastError(n,n+r);let a=Number(t.getValue(n,r===4?"i32":"i64")),s=t.getValue(n+r,"*"),o=s?t.UTF8ToString(s):"";throw new Error(`${e} ERROR_CODE: ${a}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(i)}}}),vu,Fh=z(()=>{"use strict";nt(),tn(),vu=e=>{let t=ie(),i=0,r=[],n=e||{};try{if(e?.logSeverityLevel===void 0)n.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)n.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(n.terminate=!1);let a=0;return e?.tag!==void 0&&(a=ke(e.tag,r)),i=t._OrtCreateRunOptions(n.logSeverityLevel,n.logVerbosityLevel,!!n.terminate,a),i===0&&ee("Can't create run options."),e?.extra!==void 0&&pi(e.extra,"",new WeakSet,(s,o)=>{let l=ke(s,r),u=ke(o,r);t._OrtAddRunConfigEntry(i,l,u)!==0&&ee(`Can't set a run config entry: ${s} - ${o}.`)}),[i,r]}catch(a){throw i!==0&&t._OrtReleaseRunOptions(i),r.forEach(s=>t._free(s)),a}}}),Ca,za,Oa,xt,Aa,xu,Hh=z(()=>{"use strict";nt(),tn(),Ca=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},za=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Oa=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(i=>(typeof i=="string"?i:i.name)==="webgpu")&&(e.enableMemPattern=!1)},xt=(e,t,i,r)=>{let n=ke(t,r),a=ke(i,r);ie()._OrtAddSessionConfigEntry(e,n,a)!==0&&ee(`Can't set a session config entry: ${t} - ${i}.`)},Aa=async(e,t,i)=>{for(let r of t){let n=typeof r=="string"?r:r.name,a=[];switch(n){case"webnn":if(n="WEBNN",typeof r!="string"){let d=r?.deviceType;d&&xt(e,"deviceType",d,i)}break;case"webgpu":if(n="JS",typeof r!="string"){let d=r;if(d?.preferredLayout){if(d.preferredLayout!=="NCHW"&&d.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${d.preferredLayout}`);xt(e,"preferredLayout",d.preferredLayout,i)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${n}`)}let s=ke(n,i),o=a.length,l=0,u=0;if(o>0){l=ie()._malloc(o*ie().PTR_SIZE),i.push(l),u=ie()._malloc(o*ie().PTR_SIZE),i.push(u);for(let d=0;d<o;d++)ie().setValue(l+d*ie().PTR_SIZE,a[d][0],"*"),ie().setValue(u+d*ie().PTR_SIZE,a[d][1],"*")}await ie()._OrtAppendExecutionProvider(e,s,l,u,o)!==0&&ee(`Can't append execution provider: ${n}.`)}},xu=async e=>{let t=ie(),i=0,r=[],n=e||{};Oa(n);try{let a=Ca(n.graphOptimizationLevel??"all"),s=za(n.executionMode??"sequential"),o=typeof n.logId=="string"?ke(n.logId,r):0,l=n.logSeverityLevel??2;if(!Number.isInteger(l)||l<0||l>4)throw new Error(`log severity level is not valid: ${l}`);let u=n.logVerbosityLevel??0;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log verbosity level is not valid: ${u}`);let d=typeof n.optimizedModelFilePath=="string"?ke(n.optimizedModelFilePath,r):0;if(i=t._OrtCreateSessionOptions(a,!!n.enableCpuMemArena,!!n.enableMemPattern,s,!!n.enableProfiling,0,o,l,u,d),i===0&&ee("Can't create session options."),n.executionProviders&&await Aa(i,n.executionProviders,r),n.enableGraphCapture!==void 0){if(typeof n.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${n.enableGraphCapture}`);xt(i,"enableGraphCapture",n.enableGraphCapture.toString(),r)}if(n.freeDimensionOverrides)for(let[p,c]of Object.entries(n.freeDimensionOverrides)){if(typeof p!="string")throw new Error(`free dimension override name must be a string: ${p}`);if(typeof c!="number"||!Number.isInteger(c)||c<0)throw new Error(`free dimension override value must be a non-negative integer: ${c}`);let f=ke(p,r);t._OrtAddFreeDimensionOverride(i,f,c)!==0&&ee(`Can't set a free dimension override: ${p} - ${c}.`)}return n.extra!==void 0&&pi(n.extra,"",new WeakSet,(p,c)=>{xt(i,p,c,r)}),[i,r]}catch(a){throw i!==0&&t._OrtReleaseSessionOptions(i)!==0&&ee("Can't release session options."),r.forEach(s=>t._free(s)),a}}}),Ye,Me,Je,wi,ci,rn,nn,Rr,W=z(()=>{"use strict";Ye=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Me=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},Je=(e,t)=>{let i=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],r=typeof t=="number"?t:t.reduce((n,a)=>n*a,1);return i>0?Math.ceil(r*i):void 0},wi=e=>{switch(e){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},ci=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},rn=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",nn=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Rr=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),an,Iu=z(()=>{"use strict";Qr(),an=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let i=t.headers.get("Content-Length"),r=i?parseInt(i,10):0;if(r<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let n=t.body.getReader(),a;try{a=new ArrayBuffer(r)}catch(o){if(o instanceof RangeError){let l=Math.ceil(r/65536);a=new WebAssembly.Memory({initial:l,maximum:l}).buffer}else throw o}let s=0;for(;;){let{done:o,value:l}=await n.read();if(o)break;let u=l.byteLength;new Uint8Array(a,s,u).set(l),s+=u}return new Uint8Array(a,0,r)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Ra,Ma,Ba,Da,sn,Pa,X,Be=z(()=>{"use strict";W(),Ra=["V","I","W","E","F"],Ma=(e,t)=>{console.log(`[${Ra[e]},${new Date().toISOString()}]${t}`)},sn=(e,t)=>{Ba=e,Da=t},Pa=(e,t)=>{let i=ci(e),r=ci(Ba);i>=r&&Ma(i,typeof t=="function"?t():t)},X=(...e)=>{Da&&Pa(...e)}}),Na,dt,S,hi,Su,Tu,Eu,H=z(()=>{"use strict";Na=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},dt=class{static calcShape(e,t,i=!1){let r=e.length,n=t.length;if(r===0)return t;if(n===0)return e;let a=Math.max(e.length,t.length),s=new Array(a);if(i){if(r<2||n<2)return;let o=Na.calcMatMulShape([e[r-2],e[r-1]],[t[n-2],t[n-1]]);if(o===void 0)return;[s[a-2],s[a-1]]=o}for(let o=i?3:1;o<=a;o++){let l=r-o<0?1:e[r-o],u=n-o<0?1:t[n-o];if(l!==u&&l>1&&u>1)return;let d=Math.max(l,u);if(l&&u)s[a-o]=Math.max(l,u);else{if(d>1)return;s[a-o]=0}}return s}static isValidBroadcast(e,t){let i=e.length,r=t.length;if(i>r)return!1;for(let n=1;n<=i;n++)if(e[i-n]!==1&&e[i-n]!==t[r-n])return!1;return!0}},S=class ui{static size(t){return ui.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,i=4){let r=t.length;if(r===0)return[];let n=new Array(r),a=r-1;for(;a>=0;){if(t[a]%i===0){n[a]=t[a]/i;break}if(i%t[a]!==0)throw new Error("cannot convert shape");n[a]=1,i/=t[a],a--}for(a--;a>=0;a--)n[a]=t[a];return n}static sizeFromDimension(t,i){if(i<0||i>t.length)throw new Error(`invalid dimension of ${i} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return ui.getSizeFromDimensionRange(t,i,t.length)}static sizeToDimension(t,i){if(i<0||i>t.length)throw new Error(`invalid dimension of ${i} for sizeToDimension as Tensor has ${t.length} dimensions.`);return ui.getSizeFromDimensionRange(t,0,i)}static getSizeFromDimensionRange(t,i,r){let n=1;for(let a=i;a<r;a++){if(t[a]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");n*=Number(t[a])}return n}static computeStrides(t){let i=t.length;if(i===0)return[];if(i===1)return[1];let r=new Array(i);r[i-1]=1,r[i-2]=t[i-1];for(let n=i-3;n>=0;--n)r[n]=r[n+1]*t[n+1];return r}static normalizeAxis(t,i){if(t<-i&&t>=i)throw new Error("unsupported axis for this operation.");return t<0?t+i:t}static normalizeAxes(t,i){return t.map(r=>this.normalizeAxis(r,i??t.length))}static sortBasedOnPerm(t,i){return i?i.map(r=>t[r]):t.slice().reverse()}static padShape(t,i){let r=t.length;return t.map((n,a)=>n+i[a]+i[a+r])}static areEqual(t,i){return t.length!==i.length?!1:t.every((r,n)=>r===i[n])}},hi=class Rt{static adjustPoolAttributes(t,i,r,n,a,s){if(!t&&r.length!==i.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let o=0;o<i.length-2;o++)o>=r.length?r.push(i[o+2]):r[o]=i[o+2];for(let o=0;o<r.length;o++)if(o<n.length){if(n[o]<0)throw new Error("strides should be greater than or equal to 1")}else n.push(1);for(let o=0;o<r.length;o++)if(o<a.length){if(a[o]<0)throw new Error("dilations should be greater than or equal to 1")}else a.push(1);for(let o=0;o<r.length*2;o++)if(o<s.length){if(s[o]<0)throw new Error("pad should be greater than or equal to 1")}else s.push(0);for(let o=0;o<r.length;o++){if(r[o]<=0)throw new Error("kernel shapes need to be greater than 0");if(s[o]>=r[o]||s[o+r.length]>=r[o])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,i,r,n,a,s,o){if(o){if(a.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(i.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let l=0;l<t.length-2;l++)Rt.adjustPadAndReturnShape(t[l+(s?1:2)],i[l],r[l],n[l],a,l,l+t.length-2,o)}}static computePoolOutputShape(t,i,r,n,a,s,o){if(i.length<=0)throw new Error("input shape must be of size greater than 0");let l=[i[0],i[1]];return Rt.computeShapeHelper(t,i,l,r,n,a,s,o),l}static computeConvOutputShape(t,i,r,n,a,s,o){if(t.length<=0||i.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let l=[t[0],i[0]];return Rt.computeShapeHelper(!1,t,l,r,n,a,s,o),l}static computeShapeHelper(t,i,r,n,a,s,o,l){if(t)for(let u=0;u<i.length-2;u++)r.push(1);else for(let u=0;u<i.length-2;u++)r.push(Rt.adjustPadAndReturnShape(i[u+2],n[u],a[u],s[u],o,u,u+i.length-2,l))}static adjustPadAndReturnShape(t,i,r,n,a,s,o,l){let u=r*(n-1)+1;if(l&&l!=="NOTSET")switch(l){case"VALID":return a[s]=0,a[o]=0,Math.floor((t-u)/i+1);case"SAME_LOWER":case"SAME_UPPER":if(r!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let d=((t+i-1)/i-1)*i+n-t;return a[s]=Math.floor(l==="SAME_LOWER"?(d+1)/2:d/2),a[o]=d-a[s],Math.floor((t+d-n)/i+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((t+a[s]+a[o]-u)/i+1)}},Su=class{static getShapeOfGemmResult(e,t,i,r,n){if(e.length!==2||i.length!==2)throw new Error("shape need to be of size 2");let a,s,o;t?(a=e[1],s=e[0]):(a=e[0],s=e[1]);let l=-1;if(r?(o=i[0],l=1):(o=i[1],l=0),i[l]!==s)throw new Error("dimension mismatch");if(a<=0||o<=0||s<=0)throw new Error("invalid shape specified");if(n&&!dt.isValidBroadcast(n,[a,o]))throw new Error("gemm: invalid bias shape for broadcast");return[a,o,s]}},Tu=-34028234663852886e22,Eu=34028234663852886e22}),on,ku=z(()=>{"use strict";W(),on=(e,t)=>new(wi(t))(e)}),Ki,Mr,Xi,Ua,Zi,La,Qi,Yi,Ji,Va,Cu,jh=z(()=>{"use strict";W(),Be(),Ki=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Mr=(e,t)=>{if(t==="int32")return e;let i=Ki.get(t);if(!i)throw new Error(`WebNN backend does not support data type: ${t}`);let r=i/8;if(e.byteLength%r!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${r}.`);let n=e.byteLength/r,a=new(wi(t))(e.buffer,e.byteOffset,n);switch(t){case"int64":case"uint64":{let s=new Int32Array(n);for(let o=0;o<n;o++){let l=a[o];if(l>2147483647n||l<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");s[o]=Number(l)}return new Uint8Array(s.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&a.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let s=Int32Array.from(a,Number);return new Uint8Array(s.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},Xi=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let i=e.byteLength/4,r=new Int32Array(e.buffer,e.byteOffset,i);switch(t){case"int64":{let n=BigInt64Array.from(r,BigInt);return new Uint8Array(n.buffer)}case"uint64":{if(r.some(a=>a<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let n=BigUint64Array.from(r,BigInt);return new Uint8Array(n.buffer)}case"int8":{if(r.some(a=>a<-128||a>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let n=Int8Array.from(r,Number);return new Uint8Array(n.buffer)}case"uint8":{if(r.some(n=>n<0||n>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(r,Number)}case"uint32":{if(r.some(a=>a<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let n=Uint32Array.from(r,Number);return new Uint8Array(n.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},Ua=1,Zi=()=>Ua++,La=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Qi=(e,t)=>{let i=Ki.get(e);if(!i)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((r,n)=>r*n)*i/8):0},Yi=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:i,tensor:r,dataType:n,shape:a,fallbackDataType:s}=e;this.sessionId=t,this.mlContext=i,this.mlTensor=r,this.dataType=n,this.tensorShape=a,this.fallbackDataType=s}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Qi(this.dataType,this.tensorShape)}destroy(){X("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),i=Xi(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(i);return}else return i.buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,i){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===i.length&&this.tensorShape.every((r,n)=>r===i[n])}setIsDataConverted(e){this.isDataConverted=e}},Ji=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,i,r){let n=this.tensorManager.getMLContext(e),a;if(!n.opSupportLimits().input.dataTypes.includes(t)){if(a=La.get(t),!a||!n.opSupportLimits().input.dataTypes.includes(a))throw new Error(`WebNN backend does not support data type: ${t}`);X("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${a}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(n,t,i))return this.wrapper.tensor;if(r){if(this.wrapper.byteLength!==Qi(t,i))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let s=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,i,s,!0,!0,a),r&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=Mr(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else X("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?Xi(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},Va=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}reserveTensorId(){let e=Zi();return this.tensorTrackersById.set(e,new Ji(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,i,r,n){X("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${i}, shape: ${r}, copyOld: ${n}}`);let a=this.tensorTrackersById.get(t);if(!a)throw new Error("Tensor not found.");return a.ensureTensor(e,i,r,n)}upload(e,t){let i=this.tensorTrackersById.get(e);if(!i)throw new Error("Tensor not found.");i.upload(t)}async download(e,t){X("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let i=this.tensorTrackersById.get(e);if(!i)throw new Error("Tensor not found.");return i.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,i,r){let n=this.getMLContext(e),a=Zi(),s=new Yi({sessionId:e,context:n,tensor:t,dataType:i,shape:r});return this.tensorTrackersById.set(a,new Ji(this,s)),this.externalTensors.add(s),a}async getCachedTensor(e,t,i,r,n,a,s){let o=this.getMLContext(e);for(let[u,d]of this.freeTensors.entries())if(d.canReuseTensor(o,t,i)){X("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${i}`);let p=this.freeTensors.splice(u,1)[0];return p.sessionId=e,p}X("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${i}}`);let l=await o.createTensor({dataType:s??t,shape:i,dimensions:i,usage:r,writable:n,readable:a});return new Yi({sessionId:e,context:o,tensor:l,dataType:t,shape:i,fallbackDataType:s})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},Cu=(...e)=>new Va(...e)}),It,qa,zu,Kh=z(()=>{"use strict";W(),nt(),ku(),jh(),Be(),It=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),qa=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let i=Object.keys(e).sort(),r=Object.keys(t).sort();return i.length===r.length&&i.every((n,a)=>n===r[a]&&e[n]===t[n])},zu=class{constructor(e){this.tensorManager=Cu(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,sn(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){X("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){X("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let i of t)X("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${i}}`),this.tensorManager.releaseTensorId(i);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let i=this.mlContextCache.findIndex(r=>r.gpuDevice===e);if(i!==-1)return this.mlContextCache[i].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:r}),r}}else if(e===void 0){let i=this.mlContextCache.findIndex(r=>r.options===void 0&&r.gpuDevice===void 0);if(i!==-1)return this.mlContextCache[i].mlContext;{let r=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:r}),r}}let t=this.mlContextCache.findIndex(i=>qa(i.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let i=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:i}),i}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let i=this.sessionIdsByMLContext.get(t);i||(i=new Set,this.sessionIdsByMLContext.set(t,i)),i.add(e),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e);let i=this.sessionIdsByMLContext.get(t);if(i.delete(e),i.size===0){this.sessionIdsByMLContext.delete(t);let r=this.mlContextCache.findIndex(n=>n.mlContext===t);r!==-1&&this.mlContextCache.splice(r,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){X("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,i,r,n){let a=It.get(i);if(!a)throw new Error(`Unsupported ONNX data type: ${i}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,a,r,n)}async createTemporaryTensor(e,t,i){X("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${i}}`);let r=It.get(t);if(!r)throw new Error(`Unsupported ONNX data type: ${t}`);let n=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,n,r,i,!1);let a=this.temporarySessionTensorIds.get(e);return a?a.push(n):this.temporarySessionTensorIds.set(e,[n]),n}uploadTensor(e,t){if(!ie().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");X("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let i=await this.tensorManager.download(e);return on(i,t)}}registerMLTensor(e,t,i,r){let n=It.get(i);if(!n)throw new Error(`Unsupported ONNX data type: ${i}`);let a=this.tensorManager.registerTensor(e,t,n,r);return X("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${n}, dimensions: ${r}} -> {tensorId: ${a}}`),a}registerMLConstant(e,t,i,r,n,a,s=!1){if(!a)throw new Error("External mounted files are not available.");let o=e;e.startsWith("./")&&(o=e.substring(2));let l=a.get(o);if(!l)throw new Error(`File with name ${o} not found in preloaded files.`);if(t+i>l.byteLength)throw new Error("Out of bounds: data offset and length exceed the external file data size.");let u=l.slice(t,t+i).buffer,d;switch(n.dataType){case"float32":d=new Float32Array(u);break;case"float16":d=typeof Float16Array<"u"&&Float16Array.from?new Float16Array(u):new Uint16Array(u);break;case"int32":d=new Int32Array(u);break;case"uint32":d=new Uint32Array(u);break;case"int64":if(s){let p=Mr(new Uint8Array(u),"int64");d=new Int32Array(p.buffer),n.dataType="int32"}else d=new BigInt64Array(u);break;case"uint64":d=new BigUint64Array(u);break;case"int8":d=new Int8Array(u);break;case"int4":case"uint4":case"uint8":d=new Uint8Array(u);break;default:throw new Error(`Unsupported data type: ${n.dataType} in creating WebNN Constant from external data.`)}return X("verbose",()=>`[WebNN] registerMLConstant {dataType: ${n.dataType}, shape: ${n.shape}}} ${s?"(Note: it was int64 data type and registered to int32 as workaround)":""}`),r.constant(n,d)}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let i=this.sessionGraphInputs.get(e);return i?i.includes(t):!1}isGraphOutput(e,t){let i=this.sessionGraphOutputs.get(e);return i?i.includes(t):!1}isGraphInputOutputTypeSupported(e,t,i=!0){let r=this.mlContextBySessionId.get(e),n=It.get(Ye(t));return typeof n>"u"?!1:i?!!r?.opSupportLimits().input.dataTypes.includes(n):!!r?.opSupportLimits().output.dataTypes.includes(n)}flush(){}}}),ln=z(()=>{"use strict"}),er,Jt,ei,Wa,Ga,tr,Br,Fa,Ou,Xh=z(()=>{"use strict";Be(),ln(),er=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),Jt=[],ei=e=>Math.ceil(Number(e)/16)*16,Wa=e=>{for(let t=0;t<Jt.length;t++){let i=Jt[t];if(e<=i)return i}return Math.ceil(e/16)*16},Ga=1,tr=()=>Ga++,Br=async(e,t,i,r)=>{let n=ei(i),a=e.device.createBuffer({size:n,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let s=e.getCommandEncoder();e.endComputePass(),s.copyBufferToBuffer(t,0,a,0,n),e.flush(),await a.mapAsync(GPUMapMode.READ);let o=a.getMappedRange();if(r){let l=r();return l.set(new Uint8Array(o,0,i)),l}else return new Uint8Array(o.slice(0,i))}finally{a.destroy()}},Fa=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of er)Jt.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let i=t.buffer,r=t.byteOffset,n=t.byteLength,a=ei(n),s=this.storageCache.get(e);if(!s)throw new Error("gpu data for uploading does not exist");if(Number(s.originalSize)!==n)throw new Error(`inconsistent data size. gpu data size=${s.originalSize}, data size=${n}`);let o=this.backend.device.createBuffer({mappedAtCreation:!0,size:a,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC}),l=o.getMappedRange();new Uint8Array(l).set(new Uint8Array(i,r,n)),o.unmap();let u=this.backend.device.createCommandEncoder();u.copyBufferToBuffer(o,0,s.gpuData.buffer,0,a),this.backend.device.queue.submit([u.finish()]),o.destroy(),X("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let i=this.storageCache.get(e);if(!i)throw new Error("source gpu data for memcpy does not exist");let r=this.storageCache.get(t);if(!r)throw new Error("destination gpu data for memcpy does not exist");if(i.originalSize!==r.originalSize)throw new Error("inconsistent source and destination gpu data size");let n=ei(i.originalSize),a=this.backend.getCommandEncoder();this.backend.endComputePass(),a.copyBufferToBuffer(i.gpuData.buffer,0,r.gpuData.buffer,0,n)}registerExternalBuffer(e,t,i){let r;if(i){if(r=i[0],e===i[1])return X("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${r}, buffer is the same, skip.`),r;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else r=tr();return this.storageCache.set(r,{gpuData:{id:r,type:0,buffer:e},originalSize:t}),X("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${r}, registered.`),r}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),X("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let i=Wa(e),r,n=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,a=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(n||a){let o=(n?this.freeBuffers:this.freeUniformBuffers).get(i);o?o.length>0?r=o.pop():r=this.backend.device.createBuffer({size:i,usage:t}):r=this.backend.device.createBuffer({size:i,usage:t})}else r=this.backend.device.createBuffer({size:i,usage:t});let s={id:tr(),type:0,buffer:r};return this.storageCache.set(s.id,{gpuData:s,originalSize:Number(e)}),X("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${s.id}`),s}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,i=this.storageCache.get(t);if(!i){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return X("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${i.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(i.gpuData.buffer),i.originalSize}async download(e,t){let i=this.storageCache.get(Number(e));if(!i)throw new Error("data does not exist");await Br(this.backend,i.gpuData.buffer,i.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=er.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let i=this.freeBuffers.get(e.size)||[];t===void 0||i.length>=t?e.destroy():i.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let i=this.freeUniformBuffers.get(e.size)||[];t===void 0||i.length>=t?e.destroy():i.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(i=>{i.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(X("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(i=>{i.gpuData.buffer.destroy()}),this.storageCache=new Map)}},Ou=(...e)=>new Fa(...e)}),Ha,Y,oe=z(()=>{"use strict";Ha=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Y=e=>new Ha(e)}),pt,ti,ue,ce,q,se,Dr,ut,qe,V,St,E,N,Au,un,ja,Ru,j=z(()=>{"use strict";W(),H(),pt=64,ti=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},ue=(e,t=1)=>{let i=ti(e,t);return typeof i=="string"?i:i[0]},ce=(e,t=1)=>{let i=ti(e,t);return typeof i=="string"?i:i[1]},q=(...e)=>{let t=[];return e.forEach(i=>{i.length!==0&&t.push({type:12,data:i},{type:12,data:S.computeStrides(i)})}),t},se=e=>e%4===0?4:e%2===0?2:1,Dr=(e="f32",t,i="0")=>!t||t===1?`${e}(${i})`:`vec${t}<${e}>(${i})`,ut=(e,t,i)=>e==="f32"?i:t===1?`f32(${i})`:`vec${t}<f32>(${i})`,qe=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,V=(e,t,i,r)=>e.startsWith("uniforms.")&&i>4?typeof t=="string"?r==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:r==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:i>1?`${e}[${t}]`:e,St=(e,t,i,r,n)=>{let a=typeof i=="number",s=a?i:i.length,o=[...new Array(s).keys()],l=s<2?"u32":s<=4?`vec${s}<u32>`:`array<u32, ${s}>`,u=ti(t,n),d=typeof u=="string"?u:u[1],p=typeof u=="string"?u:u[0],c={indices:l,value:d,storage:p,tensor:t},f=C=>typeof C=="string"?C:`${C}u`,h={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},g=a?"uniforms.":"",y=`${g}${e}_shape`,_=`${g}${e}_strides`,m="";for(let C=0;C<s-1;C++)m+=`
    let dim${C} = current / ${V(_,C,s)};
    let rest${C} = current % ${V(_,C,s)};
    indices[${C}] = dim${C};
    current = rest${C};
    `;m+=`indices[${s-1}] = current;`;let w=s<2?"":`
  fn o2i_${e}(offset: u32) -> ${c.indices} {
    var indices: ${c.indices};
    var current = offset;
    ${m}
    return indices;
  }`,$=C=>(h.offsetToIndices=!0,s<2?C:`o2i_${e}(${C})`),b=[];if(s>=2)for(let C=s-1;C>=0;C--)b.push(`${V(_,C,s)} * (indices[${C}])`);let v=s<2?"":`
  fn i2o_${e}(indices: ${c.indices}) -> u32 {
    return ${b.join("+")};
  }`,x=C=>(h.indicesToOffset=!0,s<2?C:`i2o_${e}(${C})`),I=(...C)=>s===0?"0u":`${c.indices}(${C.map(f).join(",")})`,T=(C,M)=>s<2?`${C}`:`${V(C,M,s)}`,O=(C,M,F)=>s<2?`${C}=${F};`:`${V(C,M,s)}=${F};`,D={},R=(C,M)=>{h.broadcastedIndicesToOffset=!0;let F=`${M.name}broadcastedIndicesTo${e}Offset`;if(F in D)return`${F}(${C})`;let Z=[];for(let le=s-1;le>=0;le--){let he=M.indicesGet("outputIndices",le+M.rank-s);Z.push(`${T(_,le)} * (${he} % ${T(y,le)})`)}return D[F]=`fn ${F}(outputIndices: ${M.type.indices}) -> u32 {
             return ${Z.length>0?Z.join("+"):"0u"};
           }`,`${F}(${C})`},A=(C,M)=>(()=>{if(c.storage===c.value)return`${e}[${C}]=${M};`;if(c.storage==="vec2<u32>"&&c.value==="i32")return`${e}[${C}]=vec2<u32>(u32(${M}), select(0u, 0xFFFFFFFFu, ${M} < 0));`;if(c.storage==="vec2<u32>"&&c.value==="u32")return`${e}[${C}]=vec2<u32>(u32(${M}), 0u);`;if(c.storage==="u32"&&c.value==="vec4<bool>")return`${e}[${C}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${M}));`;throw new Error(`not supported combination of storage type ${c.storage} and value type ${c.value} yet`)})(),k=C=>(()=>{if(c.storage===c.value)return`${e}[${C}]`;if(c.storage==="vec2<u32>"&&c.value==="i32")return`i32(${e}[${C}].x)`;if(c.storage==="vec2<u32>"&&c.value==="u32")return`u32(${e}[${C}].x)`;if(c.storage==="u32"&&c.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${C}] & 0xFFu), bool(${e}[${C}] & 0xFF00u), bool(${e}[${C}] & 0xFF0000u), bool(${e}[${C}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${c.storage} and value type ${c.value} yet`)})(),B=s<2?"":`
  fn get_${e}ByIndices(indices: ${c.indices}) -> ${d} {
    return ${k(`i2o_${e}(indices)`)};
  }`,U=s<2?"":(()=>{let C=o.map(F=>`d${F}: u32`).join(", "),M=o.map(F=>`d${F}`).join(", ");return`
  fn get_${e}(${C}) -> ${d} {
    return get_${e}ByIndices(${I(M)});
  }`})(),P=(...C)=>{if(C.length!==s)throw new Error(`indices length must be ${s}`);let M=C.map(f).join(",");return s===0?k("0u"):s===1?k(M[0]):(h.get=!0,h.getByIndices=!0,h.indicesToOffset=!0,`get_${e}(${M})`)},K=C=>s<2?k(C):(h.getByIndices=!0,h.indicesToOffset=!0,`get_${e}ByIndices(${C})`),L=s<2?"":`
  fn set_${e}ByIndices(indices: ${c.indices}, value: ${d}) {
    ${A(`i2o_${e}(indices)`,"value")}
  }`,te=s<2?"":(()=>{let C=o.map(F=>`d${F}: u32`).join(", "),M=o.map(F=>`d${F}`).join(", ");return`
  fn set_${e}(${C}, value: ${d}) {
    set_${e}ByIndices(${I(M)}, value);
  }`})();return{impl:()=>{let C=[],M=!1;return h.offsetToIndices&&(C.push(w),M=!0),h.indicesToOffset&&(C.push(v),M=!0),h.broadcastedIndicesToOffset&&(Object.values(D).forEach(F=>C.push(F)),M=!0),h.set&&(C.push(te),M=!0),h.setByIndices&&(C.push(L),M=!0),h.get&&(C.push(U),M=!0),h.getByIndices&&(C.push(B),M=!0),!a&&M&&C.unshift(`const ${y} = ${c.indices}(${i.join(",")});`,`const ${_} = ${c.indices}(${S.computeStrides(i).join(",")});`),C.join(`
`)},type:c,offsetToIndices:$,indicesToOffset:x,broadcastedIndicesToOffset:R,indices:I,indicesGet:T,indicesSet:O,set:(...C)=>{if(C.length!==s+1)throw new Error(`indices length must be ${s}`);let M=C[s];if(typeof M!="string")throw new Error("value must be string");let F=C.slice(0,s).map(f).join(",");return s===0?A("0u",M):s===1?A(F[0],M):(h.set=!0,h.setByIndices=!0,h.indicesToOffset=!0,`set_${e}(${F}, ${M})`)},setByOffset:A,setByIndices:(C,M)=>s<2?A(C,M):(h.setByIndices=!0,h.indicesToOffset=!0,`set_${e}ByIndices(${C}, ${M});`),get:P,getByOffset:k,getByIndices:K,usage:r,name:e,strides:_,shape:y,rank:s}},E=(e,t,i,r=1)=>St(e,t,i,"input",r),N=(e,t,i,r=1)=>St(e,t,i,"output",r),Au=(e,t,i)=>St(e,t,i,"atomicOutput",1),un=(e,t,i,r=1)=>St(e,t,i,"internal",r),ja=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=pt){let t=typeof e=="number"?e:e[0],i=typeof e=="number"?1:e[1],r=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||i>this.limits.maxComputeWorkgroupSizeY||r>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${i}, ${r}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*i*r>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${i}, ${r}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let n=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,a=n?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,s=n?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*i*r}u + local_idx;`;return`@compute @workgroup_size(${t}, ${i}, ${r})
  fn main(${a}) {
    ${s}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let i=e.usage==="input"?"read":"read_write",r=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${i}> ${e.name}: array<${r}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,i=1){return this.uniforms.push({name:e,type:t,length:i}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:i,length:r}of this.uniforms)if(r&&r>4)i==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${i}>, ${Math.ceil(r/8)}>`):e.push(`${t}:array<vec4<${i}>, ${Math.ceil(r/4)}>`);else{let n=r==null||r===1?i:`vec${r}<${i}>`;e.push(`${t}:${n}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},Ru=(e,t)=>new ja(e,t)}),Ka,ir,Xa,Za,Qa,Ya,we,Mu,Bu,We=z(()=>{"use strict";W(),H(),oe(),j(),Ka=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},ir=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),Xa=(e,t)=>S.sortBasedOnPerm(e,ir(e.length,t)),Za=(e,t,i,r)=>{let n=`fn perm(i: ${r.type.indices}) -> ${i.type.indices} {
    var a: ${i.type.indices};`;for(let a=0;a<t;++a)n+=`a[${e[a]}]=i[${a}];`;return n+="return a;}"},Qa=(e,t)=>{let i=[],r=[];for(let n=0;n<e.length;++n)e[n]!==1&&i.push(e[n]),e[t[n]]!==1&&r.push(t[n]);return{newShape:i,newPerm:r}},Ya=(e,t)=>{let i=0;for(let r=0;r<e.length;++r)if(t[e[r]]!==1){if(e[r]<i)return!1;i=e[r]}return!0},we=(e,t)=>{let i=e.dataType,r=e.dims.length,n=ir(r,t),a=Xa(e.dims,n),s=e.dims,o=a,l=r<2||Ya(n,e.dims),u;if(l)return u=h=>{let g=E("input",i,s,4),y=N("output",i,o,4);return`
  ${h.registerUniform("output_size","u32").declareVariables(g,y)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let h=S.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(h/64/4)},programUniforms:[{type:12,data:Math.ceil(h/4)}]}},getShaderSource:u};let{newShape:d,newPerm:p}=Qa(e.dims,n),c=S.areEqual(p,[2,3,1]),f=S.areEqual(p,[3,1,2]);if(d.length===2||c||f){s=c?[d[0],d[1]*d[2]]:f?[d[0]*d[1],d[2]]:d,o=[s[1],s[0]];let h=16;return u=g=>{let y=E("a",i,s.length),_=N("output",i,o.length);return`
  ${g.registerUniform("output_size","u32").declareVariables(y,_)}
  var<workgroup> tile : array<array<${_.type.value}, ${h+1}>, ${h}>;
  ${g.mainStart([h,h,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${h} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${h}u + local_id.x;
    let input_row = workgroup_id_x * ${h}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${y.getByIndices(`${y.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${h}u + local_id.x;
    let output_row = workgroup_id_y * ${h}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${_.setByIndices(`${_.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let g=S.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(o[1]/h),y:Math.ceil(o[0]/h)},programUniforms:[{type:12,data:g},...q(s,o)]}},getShaderSource:u}}return u=h=>{let g=E("a",i,s.length),y=N("output",i,o.length);return`
  ${h.registerUniform("output_size","u32").declareVariables(g,y)}

  ${Za(n,r,g,y)}

  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${y.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${y.setByOffset("global_idx",g.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let h=S.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:[{type:12,data:h},...q(s,o)]}},getShaderSource:u}},Mu=(e,t)=>{Ka(e.inputs,t.perm),e.compute(we(e.inputs[0],t.perm))},Bu=e=>Y({perm:e.perm})}),Ja,es,ts,is,rs,ns,as,ss,os,ls,xe,Du,Pu,Nu,Uu,Lu,Vu,qu,Wu,Gu,Fu,Zh=z(()=>{"use strict";W(),H(),j(),dn(),We(),Ja={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},es={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},ts={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},is={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},rs=(e,t)=>{let i=[];for(let r=t-e;r<t;++r)i.push(r);return i},ns=(e,t)=>{let i=[],r=e.length;for(let a=0;a<r;a++)t.indexOf(a)===-1&&i.push(e[a]);let n=t.map(a=>e[a]);return[i,n]},as=(e,t)=>{let i=e.length+t.length,r=[],n=0;for(let a=0;a<i;a++)t.indexOf(a)===-1?r.push(e[n++]):r.push(1);return r},ss=(e,t)=>{for(let i=0;i<e.length;++i)if(e[e.length-i-1]!==t-1-i)return!1;return!0},os=(e,t)=>{let i=[];if(!ss(e,t)){for(let r=0;r<t;++r)e.indexOf(r)===-1&&i.push(r);e.forEach(r=>i.push(r))}return i},ls=(e,t,i,r,n,a,s)=>{let o=i[0].dims,l=S.size(a),u=S.size(s),d=E("_A",i[0].dataType,o),p=N("output",n,a),c=64;l===1&&(c=256);let f=`
          var<workgroup> aBestValues : array<f32, ${c}>;
       `,h=g=>`
        ${g.registerUniform("reduceSize","u32").declareVariables(d,p)}
        ${f}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${g.mainStart(c)}

          let outputIndex = global_idx / ${c};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${ts[r]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${c}) {
           let candidate = f32(${d.getByOffset("offset + k")});
           bestValue = ${Ja[r]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${c}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${es[r]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${p.setByOffset("outputIndex",`${r==="mean"?`${p.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${p.type.storage}(${is[r]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${c}`,inputDependencies:["type"]},getShaderSource:h,getRunData:()=>({outputs:[{dims:a,dataType:n}],dispatchGroup:{x:l},programUniforms:[{type:12,data:u}]})}},xe=(e,t,i,r)=>{let n=e.inputs.length===1?i:Pr(e.inputs,i),a=n.axes;a.length===0&&!n.noopWithEmptyAxes&&(a=e.inputs[0].dims.map((f,h)=>h));let s=S.normalizeAxes(a,e.inputs[0].dims.length),o=s,l=e.inputs[0],u=os(o,e.inputs[0].dims.length);u.length>0&&(l=e.compute(we(e.inputs[0],u),{inputs:[0],outputs:[-1]})[0],o=rs(o.length,l.dims.length));let[d,p]=ns(l.dims,o),c=d;n.keepDims&&(c=as(d,s)),e.compute(ls(t,n.cacheKey,[l],r,e.inputs[0].dataType,c,p),{inputs:[l]})},Du=(e,t)=>{xe(e,"ReduceMeanShared",t,"mean")},Pu=(e,t)=>{xe(e,"ReduceL1Shared",t,"l1")},Nu=(e,t)=>{xe(e,"ReduceL2Shared",t,"l2")},Uu=(e,t)=>{xe(e,"ReduceLogSumExpShared",t,"logSumExp")},Lu=(e,t)=>{xe(e,"ReduceMaxShared",t,"max")},Vu=(e,t)=>{xe(e,"ReduceMinShared",t,"min")},qu=(e,t)=>{xe(e,"ReduceProdShared",t,"prod")},Wu=(e,t)=>{xe(e,"ReduceSumShared",t,"sum")},Gu=(e,t)=>{xe(e,"ReduceSumSquareShared",t,"sumSquare")},Fu=(e,t)=>{xe(e,"ReduceLogSumShared",t,"logSum")}}),Ie,us,fi,Pr,Se,ds,ps,cs,hs,fs,ms,gs,_s,ys,ws,Te,Hu,ju,Ku,Xu,Zu,Qu,Yu,Ju,ed,td,dn=z(()=>{"use strict";W(),H(),oe(),j(),Zh(),Ie=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},us=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],fi=(e,t,i,r,n,a,s=!1,o=!1)=>{let l=[],u=i[0].dims,d=u.length,p=S.normalizeAxes(n,d),c=!o&&p.length===0;u.forEach((g,y)=>{c||p.indexOf(y)>=0?s&&l.push(1):l.push(g)});let f=l.length,h=S.size(l);return{name:e,shaderCache:t,getShaderSource:g=>{let y=[],_=E("_A",i[0].dataType,d),m=N("output",a,f),w=r(_,m,p),$=w[2];for(let b=0,v=0;b<d;b++)c||p.indexOf(b)>=0?(s&&v++,$=`for(var j${b}: u32 = 0; j${b} < ${u[b]}; j${b}++) {
                  ${w[2].includes("last_index")?`let last_index = j${b};`:""}
                  ${_.indicesSet("input_indices",b,`j${b}`)}
                  ${$}
                }`):(y.push(`${_.indicesSet("input_indices",b,m.indicesGet("output_indices",v))};`),v++);return`

        ${g.registerUniform("output_size","u32").declareVariables(_,m)}

        ${g.mainStart()}
          ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${_.type.indices};
          let output_indices = ${m.offsetToIndices("global_idx")};

          ${y.join(`
`)}
          ${w[0]}       // init ops for reduce max/min
          ${w[1]}
          ${$}
          ${w[3]}
          ${w.length===4?m.setByOffset("global_idx","value"):w.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:l,dataType:a}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:[{type:12,data:h},...q(u,l)]})}},Pr=(e,t)=>{let i=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(r=>i.push(Number(r))),Y({axes:i,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Se=(e,t,i,r)=>{let n=e.inputs,a=n.length===1?i:Pr(n,i);e.compute(fi(t,{hint:a.cacheKey,inputDependencies:["rank"]},[n[0]],a.noopWithEmptyAxes&&a.axes.length===0?us:r,a.axes,n[0].dataType,a.keepDims,a.noopWithEmptyAxes),{inputs:[0]})},ds=(e,t)=>{Ie(e.inputs),Se(e,"ReduceLogSum",t,(i,r)=>[`var value = ${r.type.storage}(0);`,"",`value += ${i.getByIndices("input_indices")};`,"value = log(value);"])},ps=(e,t)=>{Ie(e.inputs),Se(e,"ReduceL1",t,(i,r)=>[`var value = ${r.type.storage}(0);`,"",`value += abs(${i.getByIndices("input_indices")});`,""])},cs=(e,t)=>{Ie(e.inputs),Se(e,"ReduceL2",t,(i,r)=>[`var t = ${r.type.value}(0); var value = ${r.type.value}(0);`,"",`t = ${i.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},hs=(e,t)=>{Ie(e.inputs),Se(e,"ReduceLogSumExp",t,(i,r)=>[`var value = ${r.type.storage}(0);`,"",`value += exp(${i.getByIndices("input_indices")});`,"value = log(value);"])},fs=(e,t)=>{Ie(e.inputs),Se(e,"ReduceMax",t,(i,r,n)=>{let a=[];for(let s=0;s<i.rank;s++)(n.indexOf(s)>=0||n.length===0)&&a.push(i.indicesSet("input_indices",s,0));return[`${a.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};`,`value = max(value, ${i.getByIndices("input_indices")});`,""]})},ms=(e,t)=>{Ie(e.inputs),Se(e,"ReduceMean",t,(i,r,n)=>{let a=1;for(let s=0;s<i.rank;s++)(n.indexOf(s)>=0||n.length===0)&&(a*=e.inputs[0].dims[s]);return["var sum = f32(0);","",`sum += f32(${i.getByIndices("input_indices")});`,`let value = ${r.type.value}(sum / ${a});`]})},gs=(e,t)=>{Ie(e.inputs),Se(e,"ReduceMin",t,(i,r,n)=>{let a=[];for(let s=0;s<i.rank;s++)(n.indexOf(s)>=0||n.length===0)&&a.push(`input_indices[${s}] = 0;`);return[`${a.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};`,`value = min(value, ${i.getByIndices("input_indices")});`,""]})},_s=(e,t)=>{Ie(e.inputs),Se(e,"ReduceProd",t,(i,r)=>[`var value = ${r.type.storage}(1);`,"",`value *= ${i.getByIndices("input_indices")};`,""])},ys=(e,t)=>{Ie(e.inputs),Se(e,"ReduceSum",t,(i,r)=>[`var value = ${r.type.storage}(0);`,"",`value += ${i.getByIndices("input_indices")};`,""])},ws=(e,t)=>{Ie(e.inputs),Se(e,"ReduceSumSquare",t,(i,r)=>[`var t = ${r.type.value}(0); var value = ${r.type.value}(0);`,"",`t = ${i.getByIndices("input_indices")}; value += t * t;`,""])},Te=(e,t,i)=>{if(t.length===0)return i;let r=1,n=1;for(let a=0;a<t.length;a++)t.indexOf(a)===-1?r*=e[a]:n*=e[a];return n<32&&r>1024},Hu=(e,t)=>{Te(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ms(e,t):Du(e,t)},ju=(e,t)=>{Te(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ps(e,t):Pu(e,t)},Ku=(e,t)=>{Te(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?cs(e,t):Nu(e,t)},Xu=(e,t)=>{Te(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?hs(e,t):Uu(e,t)},Zu=(e,t)=>{Te(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?fs(e,t):Lu(e,t)},Qu=(e,t)=>{Te(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?gs(e,t):Vu(e,t)},Yu=(e,t)=>{Te(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?_s(e,t):qu(e,t)},Ju=(e,t)=>{Te(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ys(e,t):Wu(e,t)},ed=(e,t)=>{Te(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ws(e,t):Gu(e,t)},td=(e,t)=>{Te(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ds(e,t):Fu(e,t)}}),rr,id,rd,Nr,Qh=z(()=>{"use strict";W(),oe(),dn(),rr=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},id=(e,t)=>{rr(e.inputs);let i=(r,n,a)=>{let s=[];for(let o=0;o<r.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${r.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${r.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",n.setByOffset("global_idx","best_index")]};e.compute(fi("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],i,[t.axis],7,t.keepDims),{inputs:[0]})},rd=(e,t)=>{rr(e.inputs);let i=(r,n,a)=>{let s=[];for(let o=0;o<r.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${r.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${r.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",n.setByOffset("global_idx","best_index")]};e.compute(fi("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],i,[t.axis],7,t.keepDims),{inputs:[0]})},Nr=e=>Y(e)}),$s,ii,bs,vs,xs,Nt,Is,nd,pn=z(()=>{"use strict";W(),H(),ln(),j(),$s=(e,t)=>{let i=e[0],r=e[1],n=e[2],a=e[3],s=e[4],o=e[5];if(s&&o)throw new Error("Attention cannot have both past and attention_bias");if(i.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let l=i.dims[0],u=i.dims[1],d=i.dims[2];if(n.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(r.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(r.dims[0]!==d)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(n.dims[0]!==r.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let p=n.dims[0]/3,c=p,f=c;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let w of t.qkvHiddenSizes)if(w%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");p=t.qkvHiddenSizes[0],c=t.qkvHiddenSizes[1],f=t.qkvHiddenSizes[2]}let h=u;if(p!==c)throw new Error("qkv_hidden_sizes first element should be same as the second");if(n.dims[0]!==p+c+f)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let g=0;if(s){if(c!==f)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(s.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(s.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(s.dims[1]!==l)throw new Error('Input "past" second dimension must be batch_size');if(s.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(s.dims[4]!==c/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(g=s.dims[3])}let y=h+g,_=-1,m=0;if(a)throw new Error("Mask not supported");if(s)throw new Error("past is not supported");if(o){if(o.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(o.dims[0]!==l||o.dims[1]!==t.numHeads||o.dims[2]!==u||o.dims[3]!==y)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:l,sequenceLength:u,pastSequenceLength:g,kvSequenceLength:h,totalSequenceLength:y,maxSequenceLength:_,inputHiddenSize:d,hiddenSize:p,vHiddenSize:f,headSize:Math.floor(p/t.numHeads),vHeadSize:Math.floor(f/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:m,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},ii=(e,t,i)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${i?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,bs=(e,t,i,r,n,a,s,o)=>{let l=se(s?1:a),u=64,d=a/l;d<u&&(u=32);let p=Math.ceil(a/l/u),c=[{type:12,data:t},{type:12,data:i},{type:12,data:r},{type:12,data:n},{type:12,data:d},{type:12,data:p}],f=ue(e.dataType,l),h=ce(1,l),g=["type"];s&&g.push("type"),o&&g.push("type");let y=_=>{let m=N("x",e.dataType,e.dims,l),w=[m],$=s?E("seq_lens",s.dataType,s.dims):void 0;$&&w.push($);let b=o?E("total_sequence_length_input",o.dataType,o.dims):void 0;b&&w.push(b);let v=ce(e.dataType),x=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${u}>;
  var<workgroup> thread_sum: array<f32, ${u}>;
  ${_.registerUniforms(x).declareVariables(...w)}
  ${_.mainStart([u,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${ii($,b,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${u}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${s?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${h}(-3.402823e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${h}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(l){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${l}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.402823e+38f);
    for (var i = 0u; i < ${u}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${h}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${h}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(l){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${l}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${u}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${m.type.value}(${v}(1.0) / ${v}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${h}(x[offset + i]);
        x[offset + i] = ${m.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${s?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${m.type.value}(${v}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${u};${f};${l}`,inputDependencies:g},getShaderSource:y,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:n,z:t*i},programUniforms:c})}},vs=(e,t,i,r,n,a,s,o,l)=>{let u=s+a.kvSequenceLength,d=[a.batchSize,a.numHeads,a.sequenceLength,u],p=e>1&&r,c=a.kvNumHeads?a.kvNumHeads:a.numHeads,f=p?[a.batchSize,c,u,a.headSize]:void 0,h=a.nReps?a.nReps:1,g=a.scale===0?1/Math.sqrt(a.headSize):a.scale,y=se(a.headSize),_=a.headSize/y,m=12,w={x:Math.ceil(u/m),y:Math.ceil(a.sequenceLength/m),z:a.batchSize*a.numHeads},$=[{type:12,data:a.sequenceLength},{type:12,data:_},{type:12,data:u},{type:12,data:a.numHeads},{type:12,data:a.headSize},{type:1,data:g},{type:12,data:s},{type:12,data:a.kvSequenceLength},{type:12,data:h}],b=p&&r&&S.size(r.dims)>0,v=["type","type"];b&&v.push("type"),n&&v.push("type"),o&&v.push("type"),l&&v.push("type");let x=[{dims:d,dataType:t.dataType,gpuDataType:0}];p&&x.push({dims:f,dataType:t.dataType,gpuDataType:0});let I=T=>{let O=E("q",t.dataType,t.dims,y),D=E("key",i.dataType,i.dims,y),R=[O,D];if(b){let L=E("past_key",r.dataType,r.dims,y);R.push(L)}n&&R.push(E("attention_bias",n.dataType,n.dims));let A=o?E("seq_lens",o.dataType,o.dims):void 0;A&&R.push(A);let k=l?E("total_sequence_length_input",l.dataType,l.dims):void 0;k&&R.push(k);let B=N("output",t.dataType,d),U=[B];p&&U.push(N("present_key",t.dataType,f,y));let P=ce(1,y),K=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${m}u;

  var<workgroup> tileQ: array<${O.type.storage}, ${m*m}>;
  var<workgroup> tileK: array<${O.type.storage}, ${m*m}>;
  ${T.registerUniforms(K).declareVariables(...R,...U)}
  ${T.mainStart([m,m,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${h===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${h===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${ii(A,k,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${b&&p?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${p?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${P}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${b&&p?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${p?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${P}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(y){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${y}`)}})()};
        output[outputIdx] = ${B.type.value} (sum * uniforms.alpha) + ${n?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${y};${n!==void 0};${r!==void 0};${e}`,inputDependencies:v},getRunData:()=>({outputs:x,dispatchGroup:w,programUniforms:$}),getShaderSource:I}},xs=(e,t,i,r,n,a,s=void 0,o=void 0)=>{let l=a+n.kvSequenceLength,u=n.nReps?n.nReps:1,d=n.vHiddenSize*u,p=e>1&&r,c=n.kvNumHeads?n.kvNumHeads:n.numHeads,f=p?[n.batchSize,c,l,n.headSize]:void 0,h=[n.batchSize,n.sequenceLength,d],g=12,y={x:Math.ceil(n.vHeadSize/g),y:Math.ceil(n.sequenceLength/g),z:n.batchSize*n.numHeads},_=[{type:12,data:n.sequenceLength},{type:12,data:l},{type:12,data:n.vHeadSize},{type:12,data:n.numHeads},{type:12,data:n.headSize},{type:12,data:d},{type:12,data:a},{type:12,data:n.kvSequenceLength},{type:12,data:u}],m=p&&r&&S.size(r.dims)>0,w=["type","type"];m&&w.push("type"),s&&w.push("type"),o&&w.push("type");let $=[{dims:h,dataType:t.dataType,gpuDataType:0}];p&&$.push({dims:f,dataType:t.dataType,gpuDataType:0});let b=v=>{let x=E("probs",t.dataType,t.dims),I=E("v",i.dataType,i.dims),T=[x,I];m&&T.push(E("past_value",r.dataType,r.dims));let O=s?E("seq_lens",s.dataType,s.dims):void 0;s&&T.push(O);let D=o?E("total_sequence_length_input",o.dataType,o.dims):void 0;o&&T.push(D);let R=[N("output",t.dataType,h)];p&&R.push(N("present_value",t.dataType,f));let A=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${g}u;
  var<workgroup> tileQ: array<${x.type.value}, ${g*g}>;
  var<workgroup> tileV: array<${x.type.value}, ${g*g}>;
  ${v.registerUniforms(A).declareVariables(...T,...R)}
  ${v.mainStart([g,g,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${u===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${u===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${ii(O,D,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${m&&p?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${p?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${x.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${m&&p?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${p?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${r!==void 0};${e}`,inputDependencies:w},getRunData:()=>({outputs:$,dispatchGroup:y,programUniforms:_}),getShaderSource:b}},Nt=(e,t,i,r,n,a,s,o,l,u,d=void 0,p=void 0)=>{let c=Math.min(e.outputCount,1+(s?1:0)+(o?1:0)),f=c>1?u.pastSequenceLength:0,h=f+u.kvSequenceLength,g=l&&S.size(l.dims)>0?l:void 0,y=[t,i];c>1&&s&&S.size(s.dims)>0&&y.push(s),g&&y.push(g),d&&y.push(d),p&&y.push(p);let _=e.compute(vs(c,t,i,s,g,u,f,d,p),{inputs:y,outputs:c>1?[-1,1]:[-1]})[0];e.compute(bs(_,u.batchSize,u.numHeads,f,u.sequenceLength,h,d,p),{inputs:d&&p?[_,d,p]:[_],outputs:[]});let m=[_,r];c>1&&o&&S.size(o.dims)>0&&m.push(o),d&&m.push(d),p&&m.push(p),e.compute(xs(c,_,r,o,u,f,d,p),{inputs:m,outputs:c>1?[0,2]:[0]})},Is=(e,t)=>{let i=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],r=t.sequenceLength,n=t.inputHiddenSize,a=t.headSize,s=12,o={x:Math.ceil(t.headSize/s),y:Math.ceil(t.sequenceLength/s),z:t.batchSize*t.numHeads},l=[e.inputs[0],e.inputs[1],e.inputs[2]],u=[{type:12,data:r},{type:12,data:n},{type:12,data:a},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],d=p=>{let c=N("output_q",l[0].dataType,i),f=N("output_k",l[0].dataType,i),h=N("output_v",l[0].dataType,i),g=E("input",l[0].dataType,l[0].dims),y=E("weight",l[1].dataType,l[1].dims),_=E("bias",l[2].dataType,l[2].dims),m=g.type.storage,w=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${s}u;
  var<workgroup> tileInput: array<${m}, ${s*s}>;
  var<workgroup> tileWeightQ: array<${m}, ${s*s}>;
  var<workgroup> tileWeightK: array<${m}, ${s*s}>;
  var<workgroup> tileWeightV: array<${m}, ${s*s}>;
  ${p.registerUniforms(w).declareVariables(g,y,_,c,f,h)}
  ${p.mainStart([s,s,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${m}(0);
    var valueK = ${m}(0);
    var valueV = ${m}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:i,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:i,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:i,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:u}),getShaderSource:d},{inputs:l,outputs:[-1,-1,-1]})},nd=(e,t)=>{let i=$s(e.inputs,t),[r,n,a]=Is(e,i);return Nt(e,r,n,a,e.inputs[4],void 0,void 0,void 0,e.inputs[5],i)}}),Ss,Ts,Es,ad,Yh=z(()=>{"use strict";ve(),W(),H(),oe(),j(),Ss=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let i=(r,n,a)=>{let s=n.length;if(s!==r.length)throw new Error(`${a}: num dimensions != ${s}`);n.forEach((o,l)=>{if(o!==r[l])throw new Error(`${a}: dim[${l}] do not match`)})};if(e[0].dims.length>1){let r=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);i(e[1].dims,r,"Invalid input scale"),i(e[2].dims,r,"Invalid input B"),i(e[3].dims,r,"Invalid input mean"),i(e[4].dims,r,"Invalid input var")}else i(e[1].dims,[1],"Invalid input scale"),i(e[2].dims,[1],"Invalid input B"),i(e[3].dims,[1],"Invalid input mean"),i(e[4].dims,[1],"Invalid input var")},Ts=(e,t)=>{let{epsilon:i,spatial:r,format:n}=t,a=e[0].dims,s=r?se(a[a.length-1]):1,o=n==="NHWC"&&a.length>1?s:1,l=S.size(a)/s,u=r,d=u?a.length:a,p=E("x",e[0].dataType,e[0].dims,s),c=E("scale",e[1].dataType,e[1].dims,o),f=E("bias",e[2].dataType,e[2].dims,o),h=E("inputMean",e[3].dataType,e[3].dims,o),g=E("inputVar",e[4].dataType,e[4].dims,o),y=N("y",e[0].dataType,d,s),_=()=>{let w="";if(r)w=`let cOffset = ${a.length===1?"0u":n==="NHWC"?`outputIndices[${a.length-1}] / ${s}`:"outputIndices[1]"};`;else if(n==="NCHW")w=`
            ${y.indicesSet("outputIndices","0","0")}
            let cOffset = ${y.indicesToOffset("outputIndices")};`;else{w=`var cIndices = ${c.type.indices}(0);
                       cIndices[0] = outputIndices[${a.length-1}];`;for(let $=1;$<c.rank;$++)w+=`cIndices[${$}] = outputIndices[${$}];`;w+=`let cOffset = ${c.indicesToOffset("cIndices")};`}return w},m=w=>`
  const epsilon = ${i};
  ${w.registerUniform("outputSize","u32").declareVariables(p,c,f,h,g,y)}
  ${w.mainStart()}
  ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${y.offsetToIndices(`global_idx * ${s}`)};
    ${_()}
    let scale = ${c.getByOffset("cOffset")};
    let bias = ${f.getByOffset("cOffset")};
    let inputMean = ${h.getByOffset("cOffset")};
    let inputVar = ${g.getByOffset("cOffset")};
    let x = ${p.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${y.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${r}_${s}`,inputDependencies:u?["rank","type","type","type","type"]:void 0},getShaderSource:m,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:u?[{type:12,data:l},...q(a)]:[{type:12,data:l}]})}},Es=e=>Y(e),ad=(e,t)=>{let{inputs:i,outputCount:r}=e,n=Es({...t,outputCount:r});if(J.webgpu.validateInputContent&&Ss(i,n),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(Ts(i,n))}}),ks,Cs,sd,Jh=z(()=>{"use strict";H(),j(),ks=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Cs=e=>{let t=e[0].dims,i=e[0].dims[2],r=S.size(t)/4,n=e[0].dataType,a=E("input",n,t,4),s=E("bias",n,[i],4),o=E("residual",n,t,4),l=N("output",n,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(r/64)}}),getShaderSource:u=>`
  const channels = ${i}u / 4;
  ${u.declareVariables(a,s,o,l)}

  ${u.mainStart()}
    ${u.guardAgainstOutOfBoundsWorkgroupSizes(r)}
    let value = ${a.getByOffset("global_idx")}
      + ${s.getByOffset("global_idx % channels")} + ${o.getByOffset("global_idx")};
    ${l.setByOffset("global_idx","value")}
  }`}},sd=e=>{ks(e.inputs),e.compute(Cs(e.inputs))}}),zs,Q,od,ld,ud,dd,pd,cd,hd,fd,md,Os,gd,_d,yd,wd,Mt,$d,di,bd,vd,xd,Id,Sd,Td,Ed,kd,Cd,zd,Od,Ad,Rd,Md,Bd,Dd,nr,Pd,Ur,Lr,Nd,Ud,Ld,As,Rs,Vd,cn=z(()=>{"use strict";W(),H(),oe(),j(),zs=(e,t,i,r,n,a,s)=>{let o=Math.ceil(t/4),l="";typeof n=="string"?l=`${n}(a)`:l=n("a");let u=E("inputData",i,[o],4),d=N("outputData",r,[o],4),p=[{name:"vec_size",type:"u32"}];return s&&p.push(...s),`
      ${e.registerUniforms(p).declareVariables(u,d)}

  ${a??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${u.getByOffset("global_idx")};
    ${d.setByOffset("global_idx",l)}
  }`},Q=(e,t,i,r,n,a=e.dataType,s,o)=>{let l=[{type:12,data:Math.ceil(S.size(e.dims)/4)}];return s&&l.push(...s),{name:t,shaderCache:{hint:n,inputDependencies:["type"]},getShaderSource:u=>zs(u,S.size(e.dims),e.dataType,a,i,r,o),getRunData:u=>({outputs:[{dims:e.dims,dataType:a}],dispatchGroup:{x:Math.ceil(S.size(u[0].dims)/64/4)},programUniforms:l})}},od=e=>{e.compute(Q(e.inputs[0],"Abs","abs"))},ld=e=>{e.compute(Q(e.inputs[0],"Acos","acos"))},ud=e=>{e.compute(Q(e.inputs[0],"Acosh","acosh"))},dd=e=>{e.compute(Q(e.inputs[0],"Asin","asin"))},pd=e=>{e.compute(Q(e.inputs[0],"Asinh","asinh"))},cd=e=>{e.compute(Q(e.inputs[0],"Atan","atan"))},hd=e=>{e.compute(Q(e.inputs[0],"Atanh","atanh"))},fd=e=>Y(e),md=(e,t)=>{let i;switch(t.to){case 10:i="vec4<f16>";break;case 1:i="vec4<f32>";break;case 12:i="vec4<u32>";break;case 6:i="vec4<i32>";break;case 9:i="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(Q(e.inputs[0],"Cast",i,void 0,t.cacheKey,t.to))},Os=e=>{let t,i,r=e.length>=2&&e[1].data!==0,n=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=r?e[1].getFloat32Array()[0]:-34028234663852886e22,i=n?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=r?e[1].getUint16Array()[0]:64511,i=n?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return Y({min:t,max:i})},gd=(e,t)=>{let i=t||Os(e.inputs),r=ce(e.inputs[0].dataType);e.compute(Q(e.inputs[0],"Clip",n=>`clamp(${n}, vec4<${r}>(uniforms.min), vec4<${r}>(uniforms.max))`,void 0,i.cacheKey,void 0,[{type:e.inputs[0].dataType,data:i.min},{type:e.inputs[0].dataType,data:i.max}],[{name:"min",type:r},{name:"max",type:r}]),{inputs:[0]})},_d=e=>{e.compute(Q(e.inputs[0],"Ceil","ceil"))},yd=e=>{e.compute(Q(e.inputs[0],"Cos","cos"))},wd=e=>{e.compute(Q(e.inputs[0],"Cosh","cosh"))},Mt=e=>Y(e),$d=(e,t)=>{let i=ce(e.inputs[0].dataType);e.compute(Q(e.inputs[0],"Elu",r=>`elu_vf32(${r})`,`
  const elu_alpha_ = ${i}(${t.alpha});

  fn elu_f32(a: ${i}) -> ${i} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${i}>) -> vec4<${i}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},di=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,bd=e=>{let t=ce(e.inputs[0].dataType);e.compute(Q(e.inputs[0],"Erf",i=>`erf_vf32(${i})`,di(t)))},vd=e=>{e.compute(Q(e.inputs[0],"Exp","exp"))},xd=e=>{e.compute(Q(e.inputs[0],"Floor","floor"))},Id=e=>{let t=ce(e.inputs[0].dataType);e.compute(Q(e.inputs[0],"Gelu",i=>`0.5 * ${i} * (1.0 + erf_vf32(${i} * 0.7071067811865475))`,di(t)))},Sd=(e,t)=>{let i=ce(e.inputs[0].dataType);e.compute(Q(e.inputs[0],"LeakyRelu",r=>`select(leaky_relu_alpha_ * ${r}, ${r}, ${r} >= vec4<${i}>(0.0))`,`const leaky_relu_alpha_ = ${i}(${t.alpha});`,t.cacheKey))},Td=e=>{e.compute(Q(e.inputs[0],"Not",t=>`!${t}`))},Ed=e=>{e.compute(Q(e.inputs[0],"Neg",t=>`-${t}`))},kd=e=>{e.compute(Q(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},Cd=e=>{let t=ce(e.inputs[0].dataType);e.compute(Q(e.inputs[0],"Relu",i=>`select(vec4<${t}>(0.0), ${i}, ${i} > vec4<${t}>(0.0))`))},zd=e=>{e.compute(Q(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},Od=e=>Y(e),Ad=(e,t)=>{let i=ce(e.inputs[0].dataType);e.compute(Q(e.inputs[0],"HardSigmoid",r=>`max(vec4<${i}>(0.0), min(vec4<${i}>(1.0), ${t.alpha} * ${r} + vec4<${i}>(${t.beta})))`,void 0,t.cacheKey))},Rd=e=>{e.compute(Q(e.inputs[0],"Sin","sin"))},Md=e=>{e.compute(Q(e.inputs[0],"Sinh","sinh"))},Bd=e=>{e.compute(Q(e.inputs[0],"Sqrt","sqrt"))},Dd=e=>{e.compute(Q(e.inputs[0],"Tan","tan"))},nr=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,Pd=e=>{e.compute(Q(e.inputs[0],"Tanh",nr))},Ur=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${nr("v")};
}
`,Lr=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,Nd=e=>{let t=ce(e.inputs[0].dataType);e.compute(Q(e.inputs[0],"FastGelu",Lr,Ur(t),void 0,e.inputs[0].dataType))},Ud=(e,t)=>{let i=ce(e.inputs[0].dataType);return e.compute(Q(e.inputs[0],"ThresholdedRelu",r=>`select(vec4<${i}>(0.0), ${r}, ${r} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${i}>(${t.alpha});`,t.cacheKey)),0},Ld=e=>{e.compute(Q(e.inputs[0],"Log","log"))},As=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,Rs=e=>`quick_gelu_impl(${e})`,Vd=(e,t)=>{let i=ce(e.inputs[0].dataType);e.compute(Q(e.inputs[0],"QuickGelu",Rs,As(i,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),Ms,Bs,qd,ef=z(()=>{"use strict";H(),j(),cn(),Ms=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Bs=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let i=E("input",e[0].dataType,e[0].dims,4),r=E("bias",e[0].dataType,[e[0].dims[2]],4),n=N("output",e[0].dataType,t,4),a=S.size(t)/4,s=ue(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:o=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${o.declareVariables(i,r,n)}

  ${di(s)}

  ${o.mainStart()}
    ${o.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${n.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},qd=e=>{Ms(e.inputs),e.compute(Bs(e.inputs))}}),Ds,Ps,Ee,Wd,Gd,Fd,Hd,jd,Kd,Xd,Zd,Qd,Yd,tf=z(()=>{"use strict";W(),H(),j(),Ds=(e,t,i,r,n,a,s,o,l,u,d,p)=>{let c,f;typeof o=="string"?c=f=(m,w)=>`${o}((${m}),(${w}))`:typeof o=="function"?c=f=o:(c=o.scalar,f=o.vector);let h=N("outputData",d,r.length,4),g=E("aData",l,t.length,4),y=E("bData",u,i.length,4),_;if(n)if(a){let m=S.size(t)===1,w=S.size(i)===1,$=t.length>0&&t[t.length-1]%4===0,b=i.length>0&&i[i.length-1]%4===0;m||w?_=h.setByOffset("global_idx",f(m?`${g.type.value}(${g.getByOffset("0")}.x)`:g.getByOffset("global_idx"),w?`${y.type.value}(${y.getByOffset("0")}.x)`:y.getByOffset("global_idx"))):_=`
            let outputIndices = ${h.offsetToIndices("global_idx * 4u")};
            let offsetA = ${g.broadcastedIndicesToOffset("outputIndices",h)};
            let offsetB = ${y.broadcastedIndicesToOffset("outputIndices",h)};
            ${h.setByOffset("global_idx",f(s||$?g.getByOffset("offsetA / 4u"):`${g.type.value}(${g.getByOffset("offsetA / 4u")}[offsetA % 4u])`,s||b?y.getByOffset("offsetB / 4u"):`${y.type.value}(${y.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else _=h.setByOffset("global_idx",f(g.getByOffset("global_idx"),y.getByOffset("global_idx")));else{if(!a)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let m=(w,$,b="")=>{let v=`aData[indexA${$}][componentA${$}]`,x=`bData[indexB${$}][componentB${$}]`;return`
            let outputIndices${$} = ${h.offsetToIndices(`global_idx * 4u + ${$}u`)};
            let offsetA${$} = ${g.broadcastedIndicesToOffset(`outputIndices${$}`,h)};
            let offsetB${$} = ${y.broadcastedIndicesToOffset(`outputIndices${$}`,h)};
            let indexA${$} = offsetA${$} / 4u;
            let indexB${$} = offsetB${$} / 4u;
            let componentA${$} = offsetA${$} % 4u;
            let componentB${$} = offsetB${$} % 4u;
            ${w}[${$}] = ${b}(${c(v,x)});
          `};d===9?_=`
            var data = vec4<u32>(0);
            ${m("data",0,"u32")}
            ${m("data",1,"u32")}
            ${m("data",2,"u32")}
            ${m("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:_=`
            ${m("outputData[global_idx]",0)}
            ${m("outputData[global_idx]",1)}
            ${m("outputData[global_idx]",2)}
            ${m("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(g,y,h)}

        ${p??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${_}
      }`},Ps=(e,t,i,r,n,a,s=i.dataType)=>{let o=i.dims.map(g=>Number(g)??1),l=r.dims.map(g=>Number(g)??1),u=!S.areEqual(o,l),d=o,p=S.size(o),c=!1,f=!1,h=[u];if(u){let g=dt.calcShape(o,l,!1);if(!g)throw new Error("Can't perform binary op on the given tensors");d=g.slice(),p=S.size(d);let y=S.size(o)===1,_=S.size(l)===1,m=o.length>0&&o[o.length-1]%4===0,w=l.length>0&&l[l.length-1]%4===0;h.push(y),h.push(_),h.push(m),h.push(w);let $=1;for(let b=1;b<d.length;b++){let v=o[o.length-b],x=l[l.length-b];if(v===x)$*=v;else break}$%4===0?(f=!0,c=!0):(y||_||m||w)&&(c=!0)}else c=!0;return h.push(c),{name:e,shaderCache:{hint:t+h.map(g=>g.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:g=>Ds(g,o,l,d,c,u,f,n,i.dataType,r.dataType,s,a),getRunData:()=>({outputs:[{dims:d,dataType:s}],dispatchGroup:{x:Math.ceil(p/64/4)},programUniforms:[{type:12,data:Math.ceil(S.size(d)/4)},...q(o,l,d)]})}},Ee=(e,t,i,r,n,a)=>{e.compute(Ps(t,n??"",e.inputs[0],e.inputs[1],i,r,a))},Wd=e=>{Ee(e,"Add",(t,i)=>`${t}+${i}`)},Gd=e=>{Ee(e,"Div",(t,i)=>`${t}/${i}`)},Fd=e=>{Ee(e,"Equal",{scalar:(t,i)=>`u32(${t}==${i})`,vector:(t,i)=>`vec4<u32>(${t}==${i})`},void 0,void 0,9)},Hd=e=>{Ee(e,"Mul",(t,i)=>`${t}*${i}`)},jd=e=>{let t=E("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;Ee(e,"Pow",{scalar:(i,r)=>`pow_custom(${i},${r})`,vector:(i,r)=>`pow_vector_custom(${i},${r})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},Kd=e=>{Ee(e,"Sub",(t,i)=>`${t}-${i}`)},Xd=e=>{Ee(e,"Greater",{scalar:(t,i)=>`u32(${t}>${i})`,vector:(t,i)=>`vec4<u32>(${t}>${i})`},void 0,void 0,9)},Zd=e=>{Ee(e,"Less",{scalar:(t,i)=>`u32(${t}<${i})`,vector:(t,i)=>`vec4<u32>(${t}<${i})`},void 0,void 0,9)},Qd=e=>{Ee(e,"GreaterOrEqual",{scalar:(t,i)=>`u32(${t}>=${i})`,vector:(t,i)=>`vec4<u32>(${t}>=${i})`},void 0,void 0,9)},Yd=e=>{Ee(e,"LessOrEqual",{scalar:(t,i)=>`u32(${t}<=${i})`,vector:(t,i)=>`vec4<u32>(${t}<=${i})`},void 0,void 0,9)}}),Ns,Us,Ls,Vs,Jd,ep,rf=z(()=>{"use strict";W(),H(),oe(),j(),Ns=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let i=0,r=e[i],n=r.dataType,a=r.dims.length;e.forEach((s,o)=>{if(o!==i){if(s.dataType!==n)throw new Error("input tensors should be one type");if(s.dims.length!==a)throw new Error("input tensors should have the same shape");s.dims.forEach((l,u)=>{if(u!==t&&l!==r.dims[u])throw new Error("non concat dimensions must match")})}})},Us=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,Ls=(e,t)=>{let i=e.length,r=[];for(let n=0;n<i;++n){let a=t.setByOffset("global_idx",e[n].getByIndices("indices"));i===1?r.push(a):n===0?r.push(`if (inputIndex == ${n}u) { ${a} }`):n===i-1?r.push(`else { ${a} }`):r.push(`else if (inputIndex == ${n}) { ${a} }`)}return r.join(`
`)},Vs=(e,t,i,r)=>{let n=S.size(i),a=new Array(e.length),s=new Array(e.length),o=0,l=[],u=[],d=[{type:12,data:n}];for(let g=0;g<e.length;++g)o+=e[g].dims[t],a[g]=o,u.push(e[g].dims.length),s[g]=E(`input${g}`,r,u[g]),l.push("rank"),d.push({type:12,data:a[g]});for(let g=0;g<e.length;++g)d.push(...q(e[g].dims));d.push(...q(i));let p=N("output",r,i.length),c=p.indicesGet("indices",t),f=Array.from(Array(a.length).keys()).map(g=>`uniforms.sizeInConcatAxis${g}`).join(","),h=g=>`

  ${(()=>{g.registerUniform("outputSize","u32");for(let y=0;y<e.length;y++)g.registerUniform(`sizeInConcatAxis${y}`,"u32");return g.declareVariables(...s,p)})()}

  ${Us(a.length,f)}

  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${p.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${c});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${a.length}u>(${f});
      ${c} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${Ls(s,p)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:l},getRunData:()=>({outputs:[{dims:i,dataType:r}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:d}),getShaderSource:h}},Jd=(e,t)=>{let i=e.inputs,r=i[0].dims,n=S.normalizeAxis(t.axis,r.length);Ns(i,n);let a=r.slice();a[n]=i.reduce((o,l)=>o+(l.dims.length>n?l.dims[n]:0),0);let s=i.filter(o=>S.size(o.dims)>0);e.compute(Vs(s,n,a,i[0].dataType),{inputs:s})},ep=e=>Y({axis:e.axis})}),tt,it,rt,hn,at=z(()=>{"use strict";W(),H(),tt=(e,t,i="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${i}(uniforms.clip_min)), ${t}(${i}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${i}(uniforms.alpha) * value + ${i}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${i}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},it=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},rt=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},hn=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[i,r]=e?.activation_params||[.2,.5];return{activation:t,alpha:i,beta:r}}else if(t==="Clip"){let[i,r]=e?.activation_params||[Tu,Eu];return{activation:t,clipMax:r,clipMin:i}}else if(t==="LeakyRelu"){let[i]=e?.activation_params||[.01];return{activation:t,alpha:i}}return{activation:t}}}),pe,tp,fn=z(()=>{"use strict";pe=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},tp=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),ip,nf=z(()=>{"use strict";ip=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),Dt,mn,gn=z(()=>{"use strict";W(),H(),j(),at(),Dt=(e,t,i,r,n)=>{let a=r-i;return`
      ${Array.from({length:i}).map((s,o)=>`
      if (${V(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,V(n,o+a,r))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join("")}
`},mn=(e,t,i,r,n=!1,a)=>{let s=e[0].dims,o=e[1].dims,l=s[s.length-2],u=o[o.length-1],d=s[s.length-1],p=se(u),c=se(d),f=se(l),h=S.size(i)/p/f,g=e.length>2,y=r?r.slice(0,-2):i.slice(0,-2),_=[S.size(y),l,u],m=[{type:12,data:h},{type:12,data:l},{type:12,data:u},{type:12,data:d}];it(t,m),m.push(...q(y,s,o)),g&&m.push(...q(e[2].dims)),m.push(...q(_));let w=$=>{let b=un("batch_dims",e[0].dataType,y.length),v=E("a",e[0].dataType,s.length,c),x=E("b",e[1].dataType,o.length,p),I=N("output",e[0].dataType,_.length,p),T=ue(I.type.tensor),O=tt(t,I.type.value,T),D=[v,x],R="";if(g){let B=n?p:1;D.push(E("bias",e[2].dataType,e[2].dims.length,B)),R=`${n?`value += bias[col / ${B}];`:`value += ${I.type.value}(bias[row + i]);`}`}let A=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];rt(t,A);let k=()=>{let B=`var a_data: ${v.type.value};`;for(let U=0;U<c;U++)B+=`
              let b_data${U} = b[(b_offset + (k + ${U}) * uniforms.N + col) / ${p}];`;for(let U=0;U<f;U++){B+=`a_data = a[(a_offset + (row + ${U}) * uniforms.K + k) / ${c}];`;for(let P=0;P<c;P++)B+=`
            values[${U}] = fma(${x.type.value}(a_data${c===1?"":`[${P}]`}), b_data${P}, values[${U}]);
`}return B};return`
  ${$.registerUniforms(A).registerInternalVariables(b).declareVariables(...D,I)}
  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${p})) * ${p};
    var index1 = global_idx / (uniforms.N / ${p});
    let stride1 = uniforms.M / ${f};
    let row = (index1 % stride1) * ${f};
    let batch = index1 / stride1;

    ${i.length===2?"":`let batch_indices = ${b.offsetToIndices("batch")};`}

    var a_indices: ${v.type.indices};
    ${Dt("a_indices",v,v.rank-2,b.rank,"batch_indices")}
    ${v.indicesSet("a_indices",v.rank-2,0)}
    ${v.indicesSet("a_indices",v.rank-1,0)}
    let a_offset = ${v.indicesToOffset("a_indices")};

    var b_indices: ${x.type.indices};
    ${Dt("b_indices",x,x.rank-2,b.rank,"batch_indices")}
    ${x.indicesSet("b_indices",x.rank-2,0)}
    ${x.indicesSet("b_indices",x.rank-1,0)}
    let b_offset = ${x.indicesToOffset("b_indices")};
    var values: array<${I.type.value}, ${f}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${c}) {
      ${k()}
    }
    for (var i = 0u; i < ${f}u; i++) {
      var value = values[i];
      ${R}
      ${O}
      let cur_indices = ${I.type.indices}(batch, row + i, col);
      let offset = ${I.indicesToOffset("cur_indices")};
      ${I.setByOffset(`offset / ${p}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${p};${c};${f};${n}`,inputDependencies:g?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:a?a(i):i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:m}),getShaderSource:w}}}),qs,Ws,Vr,ar,Gs,qr,Fs,mi,_n=z(()=>{"use strict";W(),H(),j(),at(),gn(),fn(),qs=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,Ws=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,Vr=(e,t,i="f32",r,n=!1,a=32,s=!1,o=32)=>{let l=t[1]*e[1],u=t[0]*e[0],d=n?l:a,p=n?a:l,c=d/t[0],f=a/t[1];if(!((n&&c===4&&e[1]===4||!n&&(c===3||c===4))&&d%t[0]===0&&a%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${n} is true, innerElementSize ${c} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${c} must be 3 or 4.
  tileAWidth ${d} must be divisible by workgroupSize[0]${t[0]}. tileInner ${a} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${c}<${i}>, ${d/c}>, ${p}>;
var<workgroup> mm_Bsub: array<array<vec4<${i}>, ${u/e[0]}>, ${a}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${c};
const tileInner = ${a};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${s?"0":"i32(globalId.z)"};
  ${r?`let batchIndices = ${r.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${l};

  let num_tiles = ${s?`${Math.ceil(o/a)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${s?`i32(globalId.z) * ${o}`:"0"};

  var acc: array<vec4<${i}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${f};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${qs(n,r)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${f}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${r?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${c===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${Ws(n,c)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},ar=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Gs=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",qr=(e,t,i="f32",r,n=!1,a=32,s=!1,o=32,l=!1)=>{let u=e[1]*t[1],d=e[0]*t[0],p=n?u:a,c=n?a:u;if(!(c%t[1]===0&&p%t[0]===0&&a%t[1]===0))throw new Error(`tileAHight ${c} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${p} must be divisible by workgroupSize[0]${t[0]}, tileInner ${a} must be divisible by workgroupSize[1]${t[1]}`);let f=c/t[1],h=p/t[0],g=a/t[1],y=l?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${u};
    let globalColStart = i32(workgroupId.x) * ${d};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${c}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${p}; inputCol = inputCol + ${t[0]}) {
          ${ar(n,r)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${a}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${d}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${r?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${i}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${n?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${u};

let tileRowA = i32(localId.y) * ${f};
let tileColA = i32(localId.x) * ${h};
let tileRowB = i32(localId.y) * ${g};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${f}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${h}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${ar(n,r)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${g}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${r?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${i}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${Gs(n)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${i}, ${p}>, ${c}>;
  var<workgroup> mm_Bsub : array<array<${i}, ${d}>, ${a}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${a};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${s?"0":"i32(globalId.z)"};
    ${r?`let batchIndices = ${r.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${s?`${Math.ceil(o/a)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${s?`i32(globalId.z) * ${o}`:"0"};

    var acc : array<array<${i}, colPerThread>, rowPerThread>;
    ${y}
  }
`},Fs=(e,t,i,r,n=!1)=>{let[a,s,o,l]=r,u=ue(r[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${pe(e,u)} {
      var value = ${pe(e,u)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${s.type.indices};
        ${Dt("aIndices",s,s.rank-2,a.rank,"batchIndices")}
        ${s.indicesSet("aIndices",s.rank-2,"u32(row)")}
        ${s.indicesSet("aIndices",s.rank-1,"u32(colIn)")}
        value = ${s.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${pe(e,u)} {
      var value = ${pe(e,u)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${o.type.indices};
        ${Dt("bIndices",o,o.rank-2,a.rank,"batchIndices")}
        ${o.indicesSet("bIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("bIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${pe(e,u)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${n?"bias[colIn]":`${pe(e,u)}(bias[row])`};`:""}
        ${i}
        ${l.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},mi=(e,t,i,r,n=!1,a)=>{let s=e[0].dims,o=e[1].dims,l=s.slice(0,-2),u=o.slice(0,-2),d=r?r.slice(0,-2):i.slice(0,-2),p=S.size(d),c=s[s.length-2],f=s[s.length-1],h=o[o.length-1],g=f%4===0&&h%4===0,y=c<=8?[4,1,1]:[4,4,1],_=[8,8,1],m=[Math.ceil(h/_[0]/y[0]),Math.ceil(c/_[1]/y[1]),Math.ceil(p/_[2]/y[2])],w=g?4:1,$=[...l,c,f/w],b=$.length,v=[...u,f,h/w],x=v.length,I=[p,c,h/w],T=[{type:6,data:c},{type:6,data:h},{type:6,data:f}];it(t,T),T.push(...q(d,$,v));let O=["rank","rank"],D=e.length>2;D&&(T.push(...q(e[2].dims)),O.push("rank")),T.push(...q(I));let R=A=>{let k=d.length,B=un("batchDims",e[0].dataType,k,1),U=ue(e[0].dataType),P=E("a",e[0].dataType,b,w),K=E("b",e[1].dataType,x,w),L=N("result",e[0].dataType,I.length,w),te=[P,K];if(D){let le=n?w:1;te.push(E("bias",e[2].dataType,e[2].dims.length,le))}let C=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];rt(t,C);let M=ue(L.type.tensor),F=tt(t,L.type.value,M),Z=Fs(w,D,F,[B,P,K,L],n);return`
  ${A.registerUniforms(C).registerInternalVariables(B).declareVariables(...te,L)}
  ${Z}
  ${g?Vr(y,_,U,B):qr(y,_,U,B)}
                   `};return{name:"MatMul",shaderCache:{hint:`${y};${t.activation};${g};${n}`,inputDependencies:O},getRunData:()=>({outputs:[{dims:a?a(i):i,dataType:e[0].dataType}],dispatchGroup:{x:m[0],y:m[1],z:m[2]},programUniforms:T}),getShaderSource:R}}}),Hs,rp,af=z(()=>{"use strict";W(),Be(),j(),at(),fn(),nf(),_n(),Hs=(e,t,i,r,n=!1,a,s=4,o=4,l=4,u="f32")=>{let d=T=>{switch(T){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${u}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${T} is not supported.`)}},p=T=>{switch(T){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${T} is not supported.`)}},c=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,f=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,h=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",g=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",y=e?"row":"col",_=e?"col":"row",m=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${y} / outWidth;
    let outCol = ${y} % outWidth;

    let WRow = ${_} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${_} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${_} % inChannels;
    var resData = ${pe(s,u)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${h} && xCol >= 0 && xCol < ${g}) {
      ${c}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${d(s)}
    }
    return resData;`,w=e?t&&r?`
    let col = colIn * ${s};
    ${m}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${m}
    }
    return ${pe(s,u)}(0.0);`:r&&i?`
    let col = colIn * ${s};
    ${m}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${m}
    }
    return ${pe(s,u)}(0.0);`,$=e?r&&i?p(o):`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${p(o)}
    }
    return ${pe(o,u)}(0.0);`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${p(o)}
    }
    return ${pe(o,u)}(0.0);`,b=pe(l,u),v=pe(e?s:o,u),x=pe(e?o:s,u),I=tt(a,b,u);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${v} {
      ${e?w:$}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${x} {
      ${e?$:w}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${b}) {
      let col = colIn * ${l};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${f}
      ${tp(n)}
      ${I}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},rp=(e,t,i,r,n,a,s,o,l)=>{let u=t.format==="NHWC",d=u?e[0].dims[3]:e[0].dims[1],p=i[0],c=u?i[2]:i[3],f=u?i[1]:i[2],h=u?i[3]:i[1],g=u&&(d%4===0||d%3===0)&&h%4===0,y=u?h:c*f,_=u?c*f:h,m=[8,8,1],w=r<=8?[4,1,1]:[4,4,1],$=[Math.ceil(y/m[0]/w[0]),Math.ceil(_/m[1]/w[1]),Math.ceil(p/m[2]/w[2])];X("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${$}`);let b=g?u&&d%4!==0?3:4:1,v=m[1]*w[1],x=m[0]*w[0],I=Math.max(m[0]*b,m[1]),T=r%v===0,O=n%x===0,D=a%I===0,R=g?[b,4,4]:[1,1,1],A=[{type:6,data:r},{type:6,data:n},{type:6,data:a},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];it(t,A),A.push(...q(e[0].dims,e[1].dims));let k=["rank","rank"];s&&(A.push(...q(e[2].dims)),k.push("rank")),A.push(...q(i));let B=U=>{let P=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];rt(t,P);let K=g?4:1,L=ue(e[0].dataType),te=`
      fn setOutputAtIndex(flatIndex : i32, value : ${g?`vec4<${L}>`:L}) {
        result[flatIndex] = ${g?`vec4<${L}>`:L}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${g?`vec4<${L}>`:L}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${g?"/ 4":""}, value);
      }`,C=E("x",e[0].dataType,e[0].dims.length,b===3?1:b),M=E("w",e[1].dataType,e[1].dims.length,K),F=[C,M],Z=N("result",e[0].dataType,i.length,K);if(s){let le=E("bias",e[2].dataType,e[2].dims.length,K);F.push(le),te+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${g?`vec4<${L}>`:L} {
          return bias[coords.${u?"w":"y"}${g?"/ 4":""}];
        }`}return`
        ${ip("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${U.registerUniforms(P).declareVariables(...F,Z)}
        ${te}
        ${Hs(u,T,O,D,s,t,R[0],R[1],R[2],L)}
        ${g?Vr(w,m,L,void 0,!u,I):qr(w,m,L,void 0,!u,I,!1,void 0,o)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${b};${g};${T};${O};${D};${v};${x};${I}`,inputDependencies:k},getRunData:()=>({outputs:[{dims:l?l(i):i,dataType:e[0].dataType}],dispatchGroup:{x:$[0],y:$[1],z:$[2]},programUniforms:A}),getShaderSource:B}}}),js,sr,Tt,Ks,or,Xs,np,ap,sf=z(()=>{"use strict";W(),Be(),H(),j(),at(),fn(),js=e=>{let t=1;for(let i=0;i<e.length;i++)t*=e[i];return t},sr=e=>typeof e=="number"?[e,e,e]:e,Tt=(e,t)=>t<=1?e:e+(e-1)*(t-1),Ks=(e,t,i,r=1)=>{let n=Tt(t,r);return Math.floor((e[0]*(i-1)-i+n)/2)},or=(e,t,i,r,n)=>{n==null&&(n=Ks(e,t[0],r[0]));let a=[0,0,0,i];for(let s=0;s<3;s++)e[s]+2*n>=t[s]&&(a[s]=Math.trunc((e[s]-t[s]+2*n)/r[s]+1));return a},Xs=(e,t,i,r,n,a,s,o,l,u)=>{let d,p,c,f;if(e==="VALID"&&(e=0),typeof e=="number"){d={top:e,bottom:e,left:e,right:e,front:e,back:e};let h=or([t,i,r,1],[o,l,u],1,[n,a,s],e);p=h[0],c=h[1],f=h[2]}else if(Array.isArray(e)){if(!e.every((g,y,_)=>g===_[0]))throw Error(`Unsupported padding parameter: ${e}`);d={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let h=or([t,i,r,1],[o,l,u],1,[n,a,s],e[0]);p=h[0],c=h[1],f=h[2]}else if(e==="SAME_UPPER"){p=Math.ceil(t/n),c=Math.ceil(i/a),f=Math.ceil(r/s);let h=(p-1)*n+o-t,g=(c-1)*a+l-i,y=(f-1)*s+u-r,_=Math.floor(h/2),m=h-_,w=Math.floor(g/2),$=g-w,b=Math.floor(y/2),v=y-b;d={top:w,bottom:$,left:b,right:v,front:_,back:m}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:d,outDepth:p,outHeight:c,outWidth:f}},np=(e,t,i,r,n,a=!1,s="channelsLast")=>{let o,l,u,d,p;if(s==="channelsLast")[o,l,u,d,p]=e;else if(s==="channelsFirst")[o,p,l,u,d]=e;else throw new Error(`Unknown dataFormat ${s}`);let[c,,f,h,g]=t,[y,_,m]=sr(i),[w,$,b]=sr(r),v=Tt(f,w),x=Tt(h,$),I=Tt(g,b),{padInfo:T,outDepth:O,outHeight:D,outWidth:R}=Xs(n,l,u,d,y,_,m,v,x,I),A=a?c*p:c,k=[0,0,0,0,0];return s==="channelsFirst"?k=[o,A,O,D,R]:s==="channelsLast"&&(k=[o,O,D,R,A]),{batchSize:o,dataFormat:s,inDepth:l,inHeight:u,inWidth:d,inChannels:p,outDepth:O,outHeight:D,outWidth:R,outChannels:A,padInfo:T,strideDepth:y,strideHeight:_,strideWidth:m,filterDepth:f,filterHeight:h,filterWidth:g,effectiveFilterDepth:v,effectiveFilterHeight:x,effectiveFilterWidth:I,dilationDepth:w,dilationHeight:$,dilationWidth:b,inShape:e,outShape:k,filterShape:t}},ap=(e,t,i,r,n,a)=>{let s=a==="channelsLast",o=s?e[0].dims[3]:e[0].dims[1],l=!1,u=[64,1,1],d={x:i.map((m,w)=>w)},p=[Math.ceil(js(d.x.map(m=>i[m]))/u[0]),1,1];X("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${p}`);let c=l?s&&o%4!==0?3:4:1,f=S.size(i),h=[{type:12,data:f},{type:12,data:r},{type:12,data:n},{type:12,data:t.strides},{type:12,data:t.dilations}];it(t,h),h.push(...q(e[0].dims,e[1].dims));let g=["rank","rank"],y=e.length===3;y&&(h.push(...q(e[2].dims)),g.push("rank")),h.push(...q(i));let _=m=>{let w=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:r.length},{name:"pads",type:"u32",length:n.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];rt(t,w);let $=l?4:1,b=ue(e[0].dataType),v=E("x",e[0].dataType,e[0].dims.length,c===3?1:c),x=E("W",e[1].dataType,e[1].dims.length,$),I=[v,x],T=N("result",e[0].dataType,i.length,$),O="";if(y){let A=E("bias",e[2].dataType,e[2].dims.length,$);I.push(A),O+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${l?`vec4<${b}>`:b} {
          return bias[${s?V("coords",4,5):V("coords",1,5)}${l?"/ 4":""}];
        }`}let D=pe(c,b),R=tt(t,D,b);return`
            ${O}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${v.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${x.getByIndices("aIndices")};
            }
          ${m.registerUniforms(w).declareVariables(...I,T)}
          ${m.mainStart()}
          ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${T.offsetToIndices("global_idx")};
              let batch = ${V("coords",0,v.rank)};
              let d2 = ${s?V("coords",v.rank-1,v.rank):V("coords",1,v.rank)};
              let xFRCCorner = vec3<u32>(${s?V("coords",1,v.rank):V("coords",2,v.rank)},
              ${s?V("coords",2,v.rank):V("coords",3,v.rank)},
              ${s?V("coords",3,v.rank):V("coords",4,v.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${s?V("uniforms.x_shape",1,v.rank):V("uniforms.x_shape",2,v.rank)};
              let xShapeZ = ${s?V("uniforms.x_shape",2,v.rank):V("uniforms.x_shape",3,v.rank)};
              let xShapeW = ${s?V("uniforms.x_shape",3,v.rank):V("uniforms.x_shape",4,v.rank)};
              let xShapeU = ${s?V("uniforms.x_shape",4,v.rank):V("uniforms.x_shape",1,v.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${s?`let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${s?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${s?`let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${s?`let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${y?"value = value + getBiasByOutputCoords(coords)":""};
              ${R}
              result[global_idx] = f32(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${s};${c};${y}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:p[0],y:p[1],z:p[2]},programUniforms:h}),getShaderSource:_}}}),sp,op,of=z(()=>{"use strict";W(),H(),j(),at(),sp=(e,t,i,r)=>{let n=e.length>2,a=n?"value += b[output_channel];":"",s=e[0].dims,o=e[1].dims,l=t.format==="NHWC",u=l?i[3]:i[1],d=u/t.group,p=l&&d>=4?se(u):1,c=S.size(i)/p,f=[{type:12,data:c},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:d}];it(t,f),f.push(...q(s,[o[0],o[1],o[2],o[3]/p]));let h=n?["rank","rank","rank"]:["rank","rank"];f.push(...q([i[0],i[1],i[2],i[3]/p]));let g=y=>{let _=N("output",e[0].dataType,i.length,p),m=ue(_.type.tensor),w=tt(t,_.type.value,m),$=E("x",e[0].dataType,s.length),b=E("w",e[1].dataType,o.length,p),v=[$,b];n&&v.push(E("b",e[2].dataType,e[2].dims,p));let x=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];rt(t,x);let I=l?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${$.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${b.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${$.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${b.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${y.registerUniforms(x).declareVariables(...v,_)}

  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${_.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${l?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${l?1:2}], outputIndices[${l?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${p} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${l?2:1}];

    var value: ${_.type.value} = ${_.type.value}(0);
    ${I}
    ${a}
    ${w}
    ${_.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${p}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:r?r(i):i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:f}),getShaderSource:g}},op=(e,t,i,r)=>{let n=e.length>2,a=se(i[3]),s=se(i[2]),o=S.size(i)/a/s,l=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/a],u=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/a],d=[i[0],i[1],i[2],i[3]/a],p=[{type:12,data:o},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];it(t,p),p.push(...q(l,u,d));let c=(s-1)*t.strides[1]+u[1],f=h=>{let g=N("output",e[0].dataType,d.length,a),y=ue(g.type.tensor),_=tt(t,g.type.value,y),m=E("x",e[0].dataType,l.length,a),w=E("w",e[1].dataType,u.length,a),$=[m,w];n&&$.push(E("b",e[2].dataType,e[2].dims,a));let b=n?"value += b[output_channel];":"",v=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return rt(t,v),`
  ${h.registerUniforms(v).declareVariables(...$,g)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${s}u;
    let col = (index1 % width1) * ${s}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${m.type.value}, ${c}>;
    var values: array<${g.type.value}, ${s}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${u[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${c}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${m.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${m.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${u[1]}; w_width++) {
          let w_val = ${w.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${s}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${s}u; i++) {
      var value = values[i];
      ${b}
      ${_}
      ${g.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${a};${s};${c};${u[0]};${u[1]}`,inputDependencies:n?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:r?r(i):i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:p}),getShaderSource:f}}}),Zs,ri,Qs,ni,Wr,lr,Ys,Js,Gr,lf=z(()=>{"use strict";H(),af(),sf(),_n(),of(),at(),gn(),We(),Zs=(e,t,i,r,n,a)=>{let s=e[0],o=e.slice(a?1:2,a?3:4),l=o.length,u=t[0],d=t.slice(2).map((c,f)=>c+(c-1)*(i[f]-1)),p=o.map((c,f)=>c+r[f]+r[f+l]).map((c,f)=>Math.floor((c-d[f]+n[f])/n[f]));return p.splice(0,0,s),p.splice(a?3:1,0,u),p},ri=[2,3,1,0],Qs=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let i=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],r=e[1].dims[1]*t.group;if(i!==r)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let n=e[0].dims.length-2;if(t.dilations.length!==n)throw new Error(`dilations should be ${n}D`);if(t.strides.length!==n)throw new Error(`strides should be ${n}D`);if(t.pads.length!==n*2)throw new Error(`pads should be ${n*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},ni=(e,t)=>{let i=e.kernelShape.slice();i.length<t[1].dims.length-2&&i.push(...Array(t[1].dims.length-2-i.length).fill(0));for(let a=2;a<t[1].dims.length;++a)i[a-2]===0&&(i[a-2]=t[1].dims[a]);let r=e.pads.slice();hi.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,i,r,e.format==="NHWC",e.autoPad);let n=Object.assign({},e);return Object.assign(n,{kernelShape:i,pads:r}),n},Wr=e=>{let t=hn(e),i=e.format,r=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],n=e.dilations,a=e.group,s=e.kernel_shape,o=e.pads,l=e.strides,u=e.w_is_const();return{autoPad:r,format:i,dilations:n,group:a,kernelShape:s,pads:o,strides:l,wIsConst:u,...t,cacheKey:`${e.format};${t.activation};`}},lr=(e,t,i,r)=>{let n=i.format==="NHWC",a=Zs(t[0].dims,t[1].dims,i.dilations,i.pads,i.strides,n);if(i.group!==1){let v=[t[0]];if(n){let x=e.kernelCustomData.wT??e.compute(we(t[1],ri),{inputs:[1],outputs:[i.wIsConst?-2:-1]})[0];i.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=x),v.push(x)}else v.push(t[1]);t.length===3&&v.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&n&&t[1].dims[0]===i.group&&t[1].dims[1]===1&&i.dilations[0]===1&&i.dilations[1]===1?e.compute(op(v,i,a,r),{inputs:v}):e.compute(sp(v,i,a,r),{inputs:v});return}let s=t.length===3,o=t[0].dims[n?1:2],l=t[0].dims[n?2:3],u=t[0].dims[n?3:1],d=t[1].dims[2],p=t[1].dims[3],c=a[n?1:2],f=a[n?2:3],h=a[n?3:1],g=n&&d===o&&p===l&&i.pads[0]===0&&i.pads[1]===0;if(g||d===1&&p===1&&i.dilations[0]===1&&i.dilations[1]===1&&i.strides[0]===1&&i.strides[1]===1&&i.pads[0]===0&&i.pads[1]===0){let v=a[0],x,I,T,O=[];if(n){let A=e.kernelCustomData.wT??e.compute(we(t[1],ri),{inputs:[1],outputs:[i.wIsConst?-2:-1]})[0];if(i.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=A),g){let k=o*l*u;x=t[0].reshape([1,v,k]),I=A.reshape([1,k,h]),T=[1,v,h]}else x=t[0].reshape([v,o*l,u]),I=A.reshape([1,u,h]),T=[v,c*f,h];O.push(x),O.push(I)}else x=t[0].reshape([v,u,o*l]),I=t[1].reshape([1,h,u]),T=[v,h,c*f],O.push(I),O.push(x);s&&O.push(t[2]);let D=T[2],R=O[0].dims[O[0].dims.length-1];D<8&&R<8?e.compute(mn(O,i,a,T,n,r),{inputs:O}):e.compute(mi(O,i,a,T,n,r),{inputs:O});return}let y=!0,_=e.kernelCustomData.wT??e.compute(we(t[1],ri),{inputs:[1],outputs:[i.wIsConst?-2:-1]})[0];i.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=_);let m=[t[0],_];s&&m.push(t[2]);let w=n?c*f:h,$=n?h:c*f,b=d*p*u;e.compute(rp(m,i,a,w,$,b,s,y,r),{inputs:m})},Ys=(e,t)=>{let i=t.format==="NHWC",r=[e.inputs[0].reshape(i?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&r.push(e.inputs[2]);let n=[0,t.pads[0],0,t.pads[1]],a=[1].concat(t.strides),s=[1].concat(t.dilations),o=[1].concat(t.kernelShape),l=ni({...t,pads:n,strides:a,dilations:s,kernelShape:o},r);lr(e,r,l,u=>i?[u[0],u[2],u[3]]:[u[0],u[1],u[3]])},Js=(e,t,i)=>{let r=i.format==="NHWC"?"channelsLast":"channelsFirst",n=ni(i,t),a=i.autoPad==="NOTSET"?i.pads:i.autoPad,s=np(t[0].dims,t[1].dims,i.strides,i.dilations,a,!1,r);e.compute(ap(t,n,s.outShape,[s.filterDepth,s.filterHeight,s.filterWidth],[s.padInfo.front,s.padInfo.top,s.padInfo.left],r))},Gr=(e,t)=>{if(Qs(e.inputs,t),e.inputs[0].dims.length===3)Ys(e,t);else if(e.inputs[0].dims.length===5)Js(e,e.inputs,t);else{let i=ni(t,e.inputs);lr(e,e.inputs,i)}}}),lp,uf=z(()=>{"use strict";W(),Be(),H(),j(),lp=(e,t,i)=>{let r=e.length>2,n=t.outputShape,a=t.format==="NHWC",s=t.group,o=e[1].dims,l=o[2]/s,u=o[3],d=a?se(l):1,p=a&&u===1&&l>=4,c=p?Math.floor(l/4)*4:Math.floor(l/d)*d,f=l-c,h=a?se(u):1,g=a?u===1?d:h:1,y=S.size(n)/h,_=[Math.ceil(y/64),1,1];X("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${_}`);let m=["rank","rank"],w=[t.strides[0],t.strides[1]],$=[t.kernelShape[a?1:2],t.kernelShape[a?2:3]],b=[t.dilations[0],t.dilations[1]],v=[$[0]+(t.dilations[0]<=1?0:(t.kernelShape[a?1:2]-1)*(t.dilations[0]-1)),$[1]+(t.dilations[1]<=1?0:(t.kernelShape[a?2:3]-1)*(t.dilations[1]-1))],x=[v[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),v[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],I=[{type:12,data:y},{type:12,data:w},{type:12,data:$},{type:12,data:b},{type:12,data:v},{type:6,data:x},{type:12,data:c},{type:12,data:l},{type:12,data:u},...q(e[0].dims,e[1].dims)];r&&(I.push(...q(e[2].dims)),m.push("rank")),I.push(...q(n));let T=O=>{let D=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:w.length},{name:"filter_dims",type:"u32",length:$.length},{name:"dilations",type:"u32",length:$.length},{name:"effective_filter_dims",type:"u32",length:v.length},{name:"pads",type:"i32",length:x.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],R=ue(e[0].dataType),A=a?1:2,k=a?2:3,B=a?3:1,U=E("W",e[1].dataType,e[1].dims.length,g),P=E("Dy",e[0].dataType,e[0].dims.length,d),K=[P,U];r&&K.push(E("bias",e[2].dataType,[n[B]].length,h));let L=N("result",e[0].dataType,n.length,h),te=()=>{let F="";if(p)d===4?F+=`
        let xValue = ${P.getByOffset("x_offset")};
        let wValue = ${U.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:d===2?F+=`
          dotProd = dotProd + dot(vec4<${R}>(${P.getByOffset("x_offset")}, ${P.getByOffset("x_offset + 1u")}), vec4<${R}>(${U.getByOffset("w_offset")}, ${U.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:d===1&&(F+=`
          dotProd = dotProd + dot(vec4<${R}>(${P.getByOffset("x_offset")}, ${P.getByOffset("x_offset + 1u")}, ${P.getByOffset("x_offset + 2u")}, ${P.getByOffset("x_offset + 3u")}), vec4<${R}>(${U.getByOffset("w_offset")}, ${U.getByOffset("w_offset + 1u")}, ${U.getByOffset("w_offset + 2u")}, ${U.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(F+=`
                  let xValue = ${a?P.getByOffset(`${P.indicesToOffset(`${P.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${d}`):P.get("batch","inputChannel","idyR","idyC")};
        `,d===1)F+=`
          let w_offset = ${U.indicesToOffset(`${U.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${U.getByOffset(`w_offset / ${g}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let Z=0;Z<d;Z++)F+=`
            let wValue${Z} = ${U.getByOffset(`${U.indicesToOffset(`${U.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${Z}, wOutChannel)`)} / ${g}`)};
            dotProd = dotProd + xValue[${Z}] * wValue${Z};`;return F},C=()=>{if(f===0)return"";if(!p)throw new Error(`packInputAs4 ${p} is not true.`);let F="";if(d===1){F+="dotProd = dotProd";for(let Z=0;Z<f;Z++)F+=`
            + ${P.getByOffset(`x_offset + ${Z}`)} * ${U.getByOffset(`w_offset + ${Z}`)}`;F+=";"}else if(d===2){if(f!==2)throw new Error(`Invalid inputChannelsRemainder ${f}.`);F+=`
          let xValue = ${P.getByOffset("x_offset")};
          let wValue = ${U.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return F},M=`
            let outputIndices = ${L.offsetToIndices(`global_idx * ${h}`)};
            let batch = ${L.indicesGet("outputIndices",0)};
            let d1 = ${L.indicesGet("outputIndices",B)};
            let r = ${L.indicesGet("outputIndices",A)};
            let c = ${L.indicesGet("outputIndices",k)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${L.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${R}(dyRCorner) + ${R}(wR)) / ${R}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${R}(uniforms.Dy_shape[${A}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${R}(dyCCorner) + ${R}(wC)) / ${R}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${R}(uniforms.Dy_shape[${k}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${p?`
                var x_offset = ${P.indicesToOffset(`${P.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${d};
                var w_offset = ${U.indicesToOffset(`${U.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${g};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${p?4:d}) {
                  ${te()}
                  inputChannel = inputChannel + ${p?4:d};
                }
                ${C()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${r?` + bias[d1 / ${h}]`:""};
            ${L.setByOffset("global_idx","value")};
          `;return`
    ${O.registerUniforms(D).declareVariables(...K,L)}
      ${O.mainStart()}
      ${O.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${M}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${d}${g}${h}${p}${f}`,inputDependencies:m},getRunData:()=>({dispatchGroup:{x:_[0],y:_[1],z:_[2]},outputs:[{dims:i?i(n):n,dataType:e[0].dataType}],programUniforms:I}),getShaderSource:T}}}),eo,to,io,ur,up,ro,dr,no,dp,df=z(()=>{"use strict";uf(),at(),We(),eo=(e,t,i,r,n,a)=>(e-1)*t+i+(r-1)*n+1-a,to=(e,t,i,r,n)=>{let a=Math.floor(e/2);t==="SAME_UPPER"?(i[r]=a,i[n]=e-a):t==="SAME_LOWER"&&(i[r]=e-a,i[n]=a)},io=(e,t,i,r,n,a,s,o,l,u)=>{let d=e.length-2,p=u.length===0;l.length<d&&l.push(...Array(d-l.length).fill(0));let c=e[0],f=t[o?3:1]*n;for(let h=0,g=e.length-d-(o?1:0);h<d;++h,++g){let y=e[g],_=p?y*s[h]:u[h],m=eo(y,s[h],a[h],t[g],i[h],_);to(m,r,a,h,h+d),p&&u.push(s[h]*(y-1)+l[h]+(t[g]-1)*i[h]+1-a[h]-a[h+d])}u.splice(0,0,c),u.splice(o?3:1,0,f)},ur=(e,t)=>{let i=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((p,c)=>p*c,1)===0){i.length=0;for(let p=2;p<t[1].dims.length;++p)i.push(t[1].dims[p])}let r=e.format==="NHWC";i.splice(0,0,t[1].dims[0]),i.splice(r?3:1,0,t[1].dims[1]);let n=e.pads.slice(),a=e.outputShape.slice(),s=e.outputPadding.slice(),o=t[0].dims,l=e.dilations.slice();if(l.reduce((p,c)=>p+c,0)===0){let p=t[0].dims.length-2;l=new Array(p).fill(1)}let u=e.strides.slice();if(u.reduce((p,c)=>p+c,0)===0){let p=t[0].dims.length-2;u=new Array(p).fill(1)}io(o,i,l,e.autoPad,e.group,n,u,r,s,a);let d=Object.assign({},e);return Object.assign(d,{kernelShape:i,pads:n,outputPadding:s,outputShape:a,dilations:l,strides:u}),d},up=e=>{let t=hn(e),i=e.format,r=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],n=e.dilations,a=e.group,s=e.kernelShape,o=e.pads,l=e.strides,u=e.wIsConst(),d=e.outputPadding,p=e.outputShape;return{autoPad:r,format:i,dilations:n,group:a,kernelShape:s,outputPadding:d,outputShape:p,pads:o,strides:l,wIsConst:u,...t,cacheKey:`${e.format};${t.activation};`}},ro=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let i=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],r=e[1].dims[0];if(i!==r)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let n=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==n))throw new Error("invalid bias");let a=e[0].dims.length-2;if(t.dilations.reduce((s,o)=>s+o,0)>0&&t.dilations.length!==a)throw new Error(`dilations should be ${a}D`);if(t.strides.reduce((s,o)=>s+o,0)>0&&t.strides.length!==a)throw new Error(`strides should be ${a}D`);if(t.pads.reduce((s,o)=>s+o,0)>0&&t.pads.length!==a*2)throw new Error(`pads should be ${a*2}D`);if(t.outputPadding.length!==a&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${a}D`);if(t.kernelShape.reduce((s,o)=>s+o,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},dr=(e,t,i,r)=>{let n=e.kernelCustomData.wT??e.compute(we(t[1],[2,3,0,1]),{inputs:[1],outputs:[i.wIsConst?-2:-1]})[0];i.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=n);let a=[t[0],n];t.length===3&&a.push(t[2]),e.compute(lp(a,i,r),{inputs:a})},no=(e,t)=>{let i=t.format==="NHWC",r=[e.inputs[0].reshape(i?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&r.push(e.inputs[2]);let n=t.kernelShape;(n.length===0||n[0]===0)&&(n=[e.inputs[1].dims[2]]);let a=t.dilations;(a.length===0||a[0]===0)&&(a=[1]);let s=t.strides;(s.length===0||s[0]===0)&&(s=[1]);let o=t.pads;o.length===0&&(o=[0,0]),o=[0,o[0],0,o[1]],s=[1].concat(s),a=[1].concat(a),n=[1].concat(n);let l=t.outputPadding;l=[0].concat(l);let u=ur({...t,pads:o,strides:s,dilations:a,kernelShape:n,outputPadding:l},r);dr(e,r,u,d=>i?[d[0],d[2],d[3]]:[d[0],d[1],d[3]])},dp=(e,t)=>{if(ro(e.inputs,t),e.inputs[0].dims.length===3)no(e,t);else{let i=ur(t,e.inputs);dr(e,e.inputs,i)}}}),ao,pp,cp,pf=z(()=>{"use strict";W(),H(),oe(),j(),ao=(e,t,i,r)=>{let n=S.size(t),a=t.length,s=E("input",e,a),o=N("output",e,a),l=i.dataType===6?i.getInt32Array()[0]:Number(i.getBigInt64Array()[0]),u=S.normalizeAxis(l,a),d=p=>{let c=` i32(${s.indicesGet("inputIndices","uniforms.axis")}) `,f=V("uniforms.input_shape","uniforms.axis",a),h=r.reverse?c+(r.exclusive?" + 1":""):"0",g=r.reverse?f:c+(r.exclusive?"":" + 1");return`
                ${p.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(s,o)}
                ${p.mainStart()}
                  ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${o.offsetToIndices("global_idx")};
                  var sum = ${o.type.value}(0);
                  let first : i32 = ${h};
                  let last : i32 = ${g};
                  for (var i : i32 = first; i < last; i++) {
                    ${s.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${s.getByIndices("inputIndices")};
                  }
                  ${o.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:r.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:[{type:12,data:n},{type:12,data:u},...q(t,t)]}),getShaderSource:d}},pp=(e,t)=>{let i=e.inputs[0].dims,r=e.inputs[0].dataType,n=e.inputs[1];e.compute(ao(r,i,n,t),{inputs:[0]})},cp=e=>{let t=e.exclusive===1,i=e.reverse===1;return Y({exclusive:t,reverse:i})}}),so,oo,lo,hp,fp,cf=z(()=>{"use strict";W(),H(),oe(),j(),so=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},oo=(e,t,i,r)=>{let n=[];n.push(`fn perm(i: ${r.type.indices}) -> ${i.type.indices} {
    var a: ${i.type.indices};`);for(let a=0;a<t;++a)n.push(i.indicesSet("a",e[a],`i[${a}]`));return n.push("return a;}"),n.join(`
`)},lo=(e,t)=>{let i,r,n,a,s,o,l=t.format==="NHWC",u=t.blocksize,d=t.mode==="DCR";l?([i,r,n,a]=e.dims,s=d?[i,r,n,u,u,a/u**2]:[i,r,n,a/u**2,u,u],o=d?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([i,r,n,a]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],s=d?[i,u,u,a/u**2,r,n]:[i,a/u**2,u,u,r,n],o=d?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let p=e.reshape(s),c=p.dims.length,f=e.dataType,h=E("a",f,c),g=N("output",f,c),y=_=>`
  ${_.registerUniform("output_size","u32").declareVariables(h,g)}

  ${oo(o,c,h,g)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${g.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${g.setByOffset("global_idx",h.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:_=>{let m=l?[i,r*u,n*u,a/u**2]:[i,a/u**2,r*u,n*u],w=S.size(m),$=p.dims,b=S.sortBasedOnPerm($,o);return{outputs:[{dims:m,dataType:_[0].dataType}],dispatchGroup:{x:Math.ceil(w/64)},programUniforms:[{type:12,data:w},...q($,b)]}},getShaderSource:y}},hp=(e,t)=>{so(e.inputs),e.compute(lo(e.inputs[0],t))},fp=e=>Y({blocksize:e.blocksize,mode:e.mode,format:e.format})}),ai,Et,pr,uo,po,co,ho,cr,fo,mp,gp,hf=z(()=>{"use strict";W(),H(),oe(),j(),ai="[a-zA-Z]|\\.\\.\\.",Et="("+ai+")+",pr="^"+Et+"$",uo="("+Et+",)*"+Et,po="^"+uo+"$",co=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let i=this.symbolToIndices.get(e);i===void 0?i=[t]:i.push(t),this.symbolToIndices.set(e,i)}},ho=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[i,r]=t.includes("->")?t.split("->",2):[t,""];if(!i.match(RegExp(po)))throw new Error("Invalid LHS term");if(i.split(",").forEach((n,a)=>{let s=e[a].dims.slice();if(!n.match(RegExp(pr)))throw new Error("Invalid LHS term");let o=this.processTerm(n,!0,s,a);this.lhs.push(o)}),r==="")r+=[...this.symbolToInfo.entries()].filter(([n,a])=>a.count===1||n==="...").map(([n])=>n).join("");else if(!r.match(RegExp(Et)))throw new Error("Invalid RHS");r.match(RegExp(ai,"g"))?.forEach(n=>{if(n==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let a=this.symbolToInfo.get(n);if(a===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(a.dimValue)}}),this.rhs=this.processTerm(r,!1,this.outputDims)}addSymbol(e,t,i){let r=this.symbolToInfo.get(e);if(r!==void 0){if(r.dimValue!==t&&r.count!==1)throw new Error("Dimension mismatch");r.count++,r.inputIndices.push(i)}else r={count:1,dimValue:t,inputIndices:[i]};this.symbolToInfo.set(e,r)}processTerm(e,t,i,r=-1){let n=i.length,a=!1,s=[],o=0;if(!e.match(RegExp(pr))&&!t&&e!=="")throw new Error("Invalid LHS term");let l=e.match(RegExp(ai,"g")),u=new co(r);return l?.forEach((d,p)=>{if(d==="..."){if(a)throw new Error("Only one ellipsis is allowed per input term");a=!0;let c=n-l.length+1;if(c<0)throw new Error("Ellipsis out of bounds");if(s=i.slice(o,o+c),this.hasEllipsis){if(this.ellipsisDims.length!==s.length||this.ellipsisDims.toString()!==s.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=s;else throw new Error("Ellipsis must be specified in the LHS");for(let f=0;f<s.length;f++){let h=String.fromCharCode(48+f);u.addSymbol(h,p+f),this.addSymbol(h,i[o++],r)}}else u.addSymbol(d,p+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(d,i[o++],r)}),u}},cr=e=>e+"_max",fo=(e,t,i,r)=>{let n=e.map(u=>u.length).map((u,d)=>E(`input${d}`,t,u)),a=S.size(r),s=N("output",t,r.length),o=[...i.symbolToInfo.keys()].filter(u=>!i.rhs.symbolToIndices.has(u)),l=u=>{let d=[],p="var prod = 1.0;",c="var sum = 0.0;",f="sum += prod;",h=[],g=[],y=[],_=[],m=i.symbolToInfo.size===i.rhs.symbolToIndices.size;i.symbolToInfo.forEach(($,b)=>{if(i.rhs.symbolToIndices.has(b)){let v=i.rhs.symbolToIndices.get(b)?.[0];v!==void 0&&i.lhs.forEach((x,I)=>{if($.inputIndices.includes(I)){let T=x.symbolToIndices.get(b);if(T===void 0)throw new Error("Invalid symbol error");T.forEach(O=>{d.push(`${n[I].indicesSet(`input${I}Indices`,O,s.indicesGet("outputIndices",v))}`)})}})}else i.lhs.forEach((v,x)=>{if($.inputIndices.includes(x)){let I=v.symbolToIndices.get(b);if(I===void 0)throw new Error("Invalid symbol error");I.forEach(T=>{h.push(`${n[x].indicesSet(`input${x}Indices`,T,`${b}`)}`)}),_.push(`prod *= ${n[x].getByIndices(`input${x}Indices`)};`)}}),g.push(`for(var ${b}: u32 = 0; ${b} < uniforms.${cr(b)}; ${b}++) {`),y.push("}")});let w=m?[...d,`let sum = ${n.map(($,b)=>$.getByIndices(`input${b}Indices`)).join(" * ")};`]:[...d,c,...g,...h,p,..._,f,...y];return`
            ${u.registerUniforms(o.map($=>({name:`${cr($)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...n,s)}

            ${u.mainStart()}
            ${u.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${s.offsetToIndices("global_idx")};
            ${n.map(($,b)=>`var input${b}Indices: ${n[b].type.indices};`).join(`
`)}
            ${w.join(`
`)};
            ${s.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:i.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let u=o.filter(p=>i.symbolToInfo.has(p)).map(p=>({type:12,data:i.symbolToInfo.get(p)?.dimValue||0}));u.push({type:12,data:a});let d=e.map((p,c)=>[...q(p)]).reduce((p,c)=>p.concat(c),u);return d.push(...q(r)),{outputs:[{dims:r,dataType:t}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:d}},getShaderSource:l}},mp=(e,t)=>{let i=new ho(e.inputs,t.equation),r=i.outputDims,n=e.inputs.map((a,s)=>a.dims);e.compute(fo(n,e.inputs[0].dataType,i,r))},gp=e=>{let t=e.equation.replace(/\s+/g,"");return Y({equation:t})}}),mo,hr,go,_o,_p,ff=z(()=>{"use strict";W(),H(),j(),mo=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,i=Array.from(e[1].getBigInt64Array(),Number),r=i.length<t.length?0:i.length-t.length,n=t.length<i.length?0:t.length-i.length;for(;r<i.length&&n<t.length;++r,++n)if(i[r]!==t[n]&&i[r]!==1&&t[n]!==1)throw new Error("Expand requires shape to be broadcastable to input")},hr=(e,t)=>{let i=e.length-t.length,r=[];for(let n=0;n<i;++n)r.push(e[n]);for(let n=0;n<t.length;++n)r.push(t[n]===1?e[n+i]:t[n]);return r},go=(e,t)=>e.length>t.length?hr(e,t):hr(t,e),_o=e=>{let t=e[0].dims,i=Array.from(e[1].getBigInt64Array(),Number),r=go(t,i),n=e[0].dataType,a=n===9||S.size(t)===1,s=n===9||t.length>0&&t[t.length-1]%4===0?4:1,o=a||r.length>0&&r[r.length-1]%4===0?4:1,l=Math.ceil(S.size(r)/o),u=p=>{let c=E("input",n,t.length,s),f=N("output",n,r.length,o),h;if(n===9){let g=(y,_,m="")=>`
          let outputIndices${_} = ${f.offsetToIndices(`outputOffset + ${_}u`)};
          let offset${_} = ${c.broadcastedIndicesToOffset(`outputIndices${_}`,f)};
          let index${_} = offset${_} / 4u;
          let component${_} = offset${_} % 4u;
          ${y}[${_}] = ${m}(${c.getByOffset(`index${_}`)}[component${_}]);
        `;h=`
        let outputOffset = global_idx * ${o};
        var data = vec4<u32>(0);
        ${g("data",0,"u32")}
        ${g("data",1,"u32")}
        ${g("data",2,"u32")}
        ${g("data",3,"u32")}
        ${f.setByOffset("global_idx","data")}
      }`}else h=`
        let outputIndices = ${f.offsetToIndices(`global_idx * ${o}`)};
        let inputOffset = ${c.broadcastedIndicesToOffset("outputIndices",f)};
        let data = ${f.type.value}(${c.getByOffset(`inputOffset / ${s}`)});
        ${f.setByOffset("global_idx","data")}
      }`;return`
    ${p.registerUniform("vec_size","u32").declareVariables(c,f)}
    ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${h}`},d=[{type:12,data:l},...q(t,r)];return{name:"Expand",shaderCache:{hint:`${r.length};${s}${o}`,inputDependencies:["rank"]},getShaderSource:u,getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:d})}},_p=e=>{mo(e.inputs),e.compute(_o(e.inputs),{inputs:[0]})}}),yo,yp,mf=z(()=>{"use strict";W(),H(),j(),cn(),yo=e=>{let t=e[0].dataType,i=S.size(e[0].dims),r=S.size(e[1].dims),n=r%4===0,a=s=>{let o=E("x",t,[1],4),l=E("bias",t,[1],4),u=N("y",t,[1],4),d=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],p=f=>`
      let bias${f}_offset: u32 = (global_idx * 4 + ${f}) % uniforms.bias_size;
      let bias${f} = ${l.getByOffset(`bias${f}_offset / 4`)}[bias${f}_offset % 4];`,c=n?`
      let bias = ${l.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${p(0)}${p(1)}${p(2)}${p(3)}
      let bias = ${o.type.value}(bias0, bias1, bias2, bias3);`;return`${s.registerUniforms(d).declareVariables(o,l,u)}

    ${Ur(ce(t))}

    ${s.mainStart(pt)}
      ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${o.getByOffset("global_idx")};
      ${c}
      let x_in = x + bias;
      ${u.setByOffset("global_idx",Lr("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${n}`,inputDependencies:["type","type"]},getShaderSource:a,getRunData:s=>({outputs:[{dims:s[0].dims,dataType:s[0].dataType}],programUniforms:[{type:12,data:Math.ceil(i/4)},{type:12,data:r}],dispatchGroup:{x:Math.ceil(i/pt/4)}})}},yp=e=>{e.inputs.length<2||S.size(e.inputs[1].dims)===0?Nd(e):e.compute(yo(e.inputs))}}),wo,$o,wp,$p,gf=z(()=>{"use strict";W(),H(),oe(),j(),wo=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},$o=(e,t)=>{let i=e[0].dims,r=e[1].dims,n=i.length,a=S.normalizeAxis(t.axis,n),s=i.slice(0);s.splice(a,1,...r);let o=i[a],l=e[0].dataType===9?4:1,u=Math.ceil(S.size(s)/l),d=[{type:12,data:u},{type:6,data:o},{type:12,data:a},...q(e[0].dims,e[1].dims,s)],p=c=>{let f=E("data",e[0].dataType,e[0].dims.length,l),h=E("inputIndices",e[1].dataType,e[1].dims.length),g=N("output",e[0].dataType,s.length,l),y=m=>{let w=r.length,$=`var indicesIndices${m}  = ${h.type.indices}(0);`;for(let b=0;b<w;b++)$+=`${w>1?`indicesIndices${m}[${b}]`:`indicesIndices${m}`} = ${s.length>1?`outputIndices${m}[uniforms.axis + ${b}]`:`outputIndices${m}`};`;$+=`
          var idx${m} = ${h.getByIndices(`indicesIndices${m}`)};
          if (idx${m} < 0) {
            idx${m} = idx${m} + uniforms.axisDimLimit;
          }
          var dataIndices${m} : ${f.type.indices};
        `;for(let b=0,v=0;b<n;b++)b===a?($+=`${n>1?`dataIndices${m}[${b}]`:`dataIndices${m}`} = u32(idx${m});`,v+=w):($+=`${n>1?`dataIndices${m}[${b}]`:`dataIndices${m}`} = ${s.length>1?`outputIndices${m}[${v}]`:`outputIndices${m}`};`,v++);return $},_;if(e[0].dataType===9){let m=(w,$,b="")=>`
          let outputIndices${$} = ${g.offsetToIndices(`outputOffset + ${$}u`)};
          ${y($)};
          let offset${$} = ${f.indicesToOffset(`dataIndices${$}`)};
          let index${$} = offset${$} / 4u;
          let component${$} = offset${$} % 4u;
          ${w}[${$}] = ${b}(${f.getByOffset(`index${$}`)}[component${$}]);
        `;_=`
        let outputOffset = global_idx * ${l};
        var value = vec4<u32>(0);
        ${m("value",0,"u32")}
        ${m("value",1,"u32")}
        ${m("value",2,"u32")}
        ${m("value",3,"u32")}
        ${g.setByOffset("global_idx","value")}
      `}else _=`
      let outputIndices = ${g.offsetToIndices("global_idx")};
      ${y("")};
      let value = ${f.getByIndices("dataIndices")};
      ${g.setByOffset("global_idx","value")};
      `;return`
      ${c.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(f,h,g)}
      ${c.mainStart()}
        ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${_}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d}),getShaderSource:p}},wp=e=>Y({axis:e.axis}),$p=(e,t)=>{let i=e.inputs;wo(i),e.compute($o(e.inputs,t))}}),bo,bp,vp,_f=z(()=>{"use strict";W(),H(),j(),bo=(e,t,i,r,n,a,s,o,l)=>{let u=[{type:12,data:a},{type:12,data:r},{type:12,data:n},{type:12,data:i},{type:12,data:s},{type:12,data:o},{type:12,data:l}],d=[a];u.push(...q(t.dims,d));let p=c=>{let f=E("indices_data",t.dataType,t.dims.length),h=N("input_slice_offsets_data",12,1,1),g=[f,h],y=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:n.length},{name:"sizes_from_slice_dims_data",type:"u32",length:i.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${c.registerUniforms(y).declareVariables(...g)}
  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${n.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${i.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${n.length}_${i.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:d,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:u}),getShaderSource:p},{inputs:[t],outputs:[-1]})[0]},bp=(e,t)=>{let i=e.inputs,r=i[0].dims,n=i[0].dataType,a=i[1].dims,s=a[a.length-1],o=S.sizeToDimension(a,a.length-1),l=S.sizeFromDimension(r,t.batchDims+s),u=S.sizeToDimension(r,t.batchDims),d=S.sizeFromDimension(r,t.batchDims),p=o/u,c=new Array(s),f=l;for(let $=0;$<s;++$)c[s-1-$]=f,f*=r[t.batchDims+s-1-$];let h=bo(e,i[1],c,t.batchDims,r,o,p,d,s),g=t.batchDims+s;if(g>r.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let y=a.slice(0,-1).concat(r.slice(g)),_=S.size(y),m=[{type:12,data:_},{type:12,data:l},...q(i[0].dims,h.dims,y)],w=$=>{let b=E("data",i[0].dataType,i[0].dims.length),v=E("slice_offsets",12,h.dims.length),x=N("output",i[0].dataType,y.length);return`
          ${$.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(b,v,x)}
            ${$.mainStart()}
            ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:y,dataType:n}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:m}),getShaderSource:w},{inputs:[i[0],h]})},vp=e=>({batchDims:e.batch_dims,cacheKey:""})}),vo,xo,xp,Ip,yf=z(()=>{"use strict";W(),H(),oe(),j(),vo=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let i=S.normalizeAxis(t.quantizeAxis,e[0].dims.length),r=t.blockSize,n=e[0],a=e[2],s=e.length===4?e[3]:void 0;if(a.dims.length!==n.dims.length||!n.dims.map((o,l)=>l===i?Math.ceil(o/r)===a.dims[l]:o===a.dims[l]).reduce((o,l)=>o&&l,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(s){if(s.dataType!==n.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(s.dims.length!==a.dims.length||!s.dims.map((o,l)=>o===a.dims[l]).reduce((o,l)=>o&&l,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},xo=(e,t)=>{let i=e[0].dims,r=e[1].dims,n=i.length,a=S.normalizeAxis(t.gatherAxis,n),s=S.normalizeAxis(t.quantizeAxis,n),o=i.slice(0);o.splice(a,1,...r);let l=S.size(o),u=e[2].dataType,d=e[0].dataType===22,p=[{type:12,data:l},{type:12,data:s},{type:12,data:a},{type:12,data:t.blockSize},...q(...e.map((f,h)=>f.dims),o)],c=f=>{let h=E("data",e[0].dataType,e[0].dims.length),g=E("inputIndices",e[1].dataType,e[1].dims.length),y=E("scales",e[2].dataType,e[2].dims.length),_=e.length>3?E("zeroPoint",e[3].dataType,e[3].dims.length):void 0,m=N("output",u,o.length),w=[h,g,y];_&&w.push(_);let $=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${f.registerUniforms($).declareVariables(...w,m)}
        ${f.mainStart()}
        let output_indices = ${m.offsetToIndices("global_idx")};
        var indices_indices = ${g.type.indices}(0);
        ${r.length>1?`
          for (var i: u32 = 0; i < ${r.length}; i++) {
            let index = ${m.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${g.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${m.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${h.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${m.indicesGet("output_indices","i")};
          ${h.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${g.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${i[a]};
        }
        ${h.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${o.length}; i++) {
          let index = ${m.indicesGet("output_indices",`i + ${r.length} - 1`)};
          ${h.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${h.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${h.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${d?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${y.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${y.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${y.getByIndices("scale_indices")};
        ${_?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${_.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${_.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${d?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${ce(u)}(quantized_data - zero_point) * scale;
        ${m.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((f,h)=>h!==1).map(f=>f.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(f,h)=>"rank")},getRunData:()=>({outputs:[{dims:o,dataType:u}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:p}),getShaderSource:c}},xp=(e,t)=>{let i=e.inputs;vo(i,t),e.compute(xo(e.inputs,t))},Ip=e=>Y({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),Io,So,Sp,Tp,wf=z(()=>{"use strict";W(),H(),oe(),j(),Io=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},So=(e,t)=>{let i=e[0].dims,r=e[0].dataType,n=i.length,a=e[1].dims,s=e[1].dataType,o=S.normalizeAxis(t.axis,n),l=i[o],u=a.slice(0),d=S.size(u),p=E("input",r,n),c=E("indicesInput",s,a.length),f=N("output",r,u.length),h=[{type:12,data:d},{type:6,data:l},{type:12,data:o}];return h.push(...q(i,a,u)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:h}),getShaderSource:g=>`
      ${g.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(p,c,f)}
      ${g.mainStart()}
      ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${f.offsetToIndices("global_idx")};

      var idx = ${c.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${p.type.indices}(outputIndices);
      ${p.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${p.getByIndices("inputIndices")};

      ${f.setByOffset("global_idx","value")};
  }`}},Sp=e=>Y({axis:e.axis}),Tp=(e,t)=>{let i=e.inputs;Io(i),e.compute(So(e.inputs,t))}}),To,Eo,Ep,kp,$f=z(()=>{"use strict";W(),H(),j(),To=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},Eo=(e,t)=>{let i=e[0].dims.slice(),r=e[1].dims.slice(),[n,a,s]=Su.getShapeOfGemmResult(i,t.transA,r,t.transB,e.length===3?e[2].dims:void 0),o=[n,a];if(!o)throw new Error("Can't use gemm on the given tensors");let l=16,u=Math.ceil(a/l),d=Math.ceil(n/l),p=!0,c=S.size(o),f=[{type:12,data:p?u:c},{type:12,data:n},{type:12,data:a},{type:12,data:s},{type:1,data:t.alpha},{type:1,data:t.beta}],h=["type","type"];e.length===3&&(f.push(...q(e[2].dims)),h.push("rank")),f.push(...q(o));let g=_=>{let m="";t.transA&&t.transB?m="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?m="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?m="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(m="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let w=t.alpha===1?"":"value *= uniforms.alpha;",$=E("a",e[0].dataType,e[0].dims),b=E("b",e[1].dataType,e[1].dims),v=$.type.value,x=null,I=[$,b];e.length===3&&(x=E("c",e[2].dataType,e[2].dims.length),I.push(x));let T=N("output",e[0].dataType,o.length);I.push(T);let O=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${_.registerUniforms(O).declareVariables(...I)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${v}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${m}
    }

    ${w}
    ${x!=null?`let cOffset = ${x.broadcastedIndicesToOffset("vec2(m, n)",T)}; value += ${v}(uniforms.beta) * ${x.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},y=_=>{let m=E("a",e[0].dataType,e[0].dims),w=E("b",e[1].dataType,e[1].dims),$=null,b=[m,w];e.length===3&&($=E("c",e[2].dataType,e[2].dims.length),b.push($));let v=N("output",e[0].dataType,o.length);b.push(v);let x=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],I="",T="";t.transA&&t.transB?(T=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${w.type.value}(0);
      }
      `,I="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(T=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${w.type.value}(0);
      }
      `,I="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(T=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${w.type.value}(0);
      }
      `,I="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(T=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${w.type.value}(0);
      }
      `,I="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let O=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${_.registerUniforms(x).declareVariables(...b)}
  var<workgroup> tile_a: array<array<${m.type.storage}, ${l}>, ${l}>;
  var<workgroup> tile_b: array<array<${w.type.storage}, ${l}>, ${l}>;
  ${_.mainStart([l,l,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${l};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${l};
    let num_tiles = (uniforms.K - 1) / ${l} + 1;
    var k_start = 0u;
    var value = ${v.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${T}
      k_start = k_start + ${l};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${l}; k++) {
        ${I}
      }
      workgroupBarrier();
    }

    ${O}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${$!=null?`let cOffset = ${$.broadcastedIndicesToOffset("vec2(m, n)",v)}; value += ${v.type.value}(uniforms.beta) * ${$.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return p?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:u*d},programUniforms:f}),getShaderSource:y}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:f}),getShaderSource:g}},Ep=e=>{let t=e.transA,i=e.transB,r=e.alpha,n=e.beta;return{transA:t,transB:i,alpha:r,beta:n,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},kp=(e,t)=>{To(e.inputs),e.compute(Eo(e.inputs,t))}}),Ae,Re,je,Ke,ko,Co,zo,Oo,Ao,Ro,Mo,Bo,Cp,zp,bf=z(()=>{"use strict";W(),H(),oe(),j(),[Ae,Re,je,Ke]=[0,1,2,3],ko=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},Co=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,zo=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,Oo=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,Ao=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,Ro=(e,t,i)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${Ae}] = batch;
     indices[${Re}] = channel;`+(()=>{switch(i.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${je}] = u32(r);
            indices[${Ke}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${je}] = u32(clamp(r, 0, H - 1));
          indices[${Ke}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${je}] = gs_reflect(r, border[1], border[3]);
          indices[${Ke}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${i.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,Mo=(e,t,i)=>(()=>{switch(i.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${Ae}], indices[${Re}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${Ae}], indices[${Re}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${Ae}], indices[${Re}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${Ae}], indices[${Re}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${Ae}], indices[${Re}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${Ae}], indices[${Re}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${i.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,Bo=(e,t)=>{let i=E("x",e[0].dataType,e[0].dims.length),r=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],n=E("grid",e[1].dataType,r.length,2),a=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(a=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[Ae,Re,je,Ke]=[0,3,1,2]);let s=N("output",e[0].dataType,a.length),o=i.type.value,l=S.size(a),u=[{type:12,data:l},...q(e[0].dims,r,a)],d=p=>`
  ${p.registerUniform("output_size","u32").declareVariables(i,n,s)}
  ${Co}
  ${zo(o)}
  ${Oo(t)}
  ${Ao(t)}
  ${Ro(i,o,t)}

  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${je}]);
      let W_in = i32(uniforms.x_shape[${Ke}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${s.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${Ae}], indices[${je}], indices[${Ke}]);
      let nxy = ${n.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${Mo(s,o,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:p=>{let c=S.size(a);return{outputs:[{dims:a,dataType:p[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:u}},getShaderSource:d}},Cp=(e,t)=>{ko(e.inputs),e.compute(Bo(e.inputs,t))},zp=e=>Y({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),me,Do,Op,fr,Po,Bt,Ap,Rp=z(()=>{"use strict";W(),H(),oe(),ln(),pn(),j(),We(),me=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,Do=(e,t)=>{let i=e[0],r=me(e,1),n=me(e,2),a=me(e,3),s=me(e,4),o=me(e,5),l=me(e,6),u=me(e,7);if(i.dims.length!==3&&i.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let d=i.dims[0],p=i.dims[1],c=i.dims.length===3?i.dims[2]:t.numHeads*i.dims[4],f=p,h=0,g=0,y=Math.floor(c/t.numHeads);if(l&&u&&S.size(l.dims)&&S.size(u.dims)){if(l.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(l.dims[0]!==d||l.dims[1]!==t.numHeads||l.dims[3]!==y)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(u.dims[0]!==d||u.dims[1]!==t.numHeads||u.dims[3]!==y)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(l.dims[2]!==u.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(u.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');h=l.dims[2],g=l.dims[2]}else if(l&&S.size(l.dims)||u&&S.size(u.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let _;if(r&&S.size(r.dims)>0){if(i.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(r.dims.length<3||r.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(i.dims[0]!==r.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(r.dims.length===3){if(r.dims[2]!==i.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');_=2,f=r.dims[1]}else if(r.dims.length===5){if(r.dims[2]!==t.numHeads||r.dims[3]!==2||r.dims[4]!==y)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(n)throw new Error('Expect "value" be none when "key" has packed kv format.');_=5,f=r.dims[1]}else{if(r.dims[1]!==t.numHeads||r.dims[3]!==y)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');_=0,f=r.dims[2]}}else{if(i.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(i.dims[2]!==t.numHeads||i.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');_=3}if(a&&S.size(a.dims)>0){if(a.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(r&&r.dims.length===5&&r.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let m=h+f,w=0;if(s&&S.size(s.dims)>0){w=8;let x=s.dims;throw x.length===1?x[0]===d?w=1:x[0]===3*d+2&&(w=3):x.length===2&&x[0]===d&&x[1]===m&&(w=5),w===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let $=!1,b=c;if(n&&S.size(n.dims)>0){if(n.dims.length!==3&&n.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(i.dims[0]!==n.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(n.dims.length===3){if(f!==n.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');b=n.dims[2]}else{if(f!==n.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');b=n.dims[1]*n.dims[3],$=!0}}let v=!1;if(s&&S.size(s.dims)>0)throw new Error("Key padding mask is not supported");if(o&&S.size(o.dims)>0){if(o.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(o.dims[0]!==d||o.dims[1]!==t.numHeads||o.dims[2]!==p||o.dims[3]!==m)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:d,sequenceLength:p,pastSequenceLength:h,kvSequenceLength:f,totalSequenceLength:m,maxSequenceLength:g,inputHiddenSize:0,hiddenSize:c,vHiddenSize:b,headSize:y,vHeadSize:Math.floor(b/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:w,scale:t.scale,broadcastResPosBias:v,passPastInKv:$,qkvFormat:_}},Op=e=>Y({...e}),fr=Y({perm:[0,2,1,3]}),Po=(e,t,i,r,n,a,s)=>{let o=[r,n,a],l=S.size(o),u=[{type:12,data:l},{type:12,data:s},{type:12,data:a}],d=p=>{let c=N("qkv_with_bias",t.dataType,o),f=E("qkv",t.dataType,o),h=E("bias",i.dataType,o),g=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${p.registerUniforms(g).declareVariables(f,h,c)}
  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:u}),getShaderSource:d},{inputs:[t,i],outputs:[-1]})[0]},Bt=(e,t,i,r,n,a,s,o)=>{let l=a;if(s&&S.size(s.dims)>0){if(r===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return l=Po(e,a,s,t,r,i*n,o),l=l.reshape([t,r,i,n]),i===1||r===1?l:e.compute(we(l,fr.perm),{inputs:[l],outputs:[-1]})[0]}else return a.dims.length===3&&(l=a.reshape([t,r,i,n])),i===1||r===1?l:e.compute(we(l,fr.perm),{inputs:[l],outputs:[-1]})[0]},Ap=(e,t)=>{let i=Do(e.inputs,t),r=e.inputs[0],n=me(e.inputs,1),a=me(e.inputs,2),s=me(e.inputs,3),o=me(e.inputs,4),l=me(e.inputs,5),u=me(e.inputs,6),d=me(e.inputs,7);if(r.dims.length===5)throw new Error("Packed QKV is not implemented");if(n?.dims.length===5)throw new Error("Packed KV is not implemented");let p=n&&a&&n.dims.length===4&&a.dims.length===4,c=Bt(e,i.batchSize,i.numHeads,i.sequenceLength,i.headSize,r,s,0);if(p)return Nt(e,c,n,a,o,void 0,u,d,l,i);if(!n||!a)throw new Error("key and value must be provided");let f=Bt(e,i.batchSize,i.numHeads,i.kvSequenceLength,i.headSize,n,s,i.hiddenSize),h=Bt(e,i.batchSize,i.numHeads,i.kvSequenceLength,i.vHeadSize,a,s,2*i.hiddenSize);Nt(e,c,f,h,o,void 0,u,d,l,i)}}),No,Uo,Lo,Vo,Fr,Mp,Bp,Dp=z(()=>{"use strict";W(),H(),oe(),j(),No=e=>{if(!e||e.length<1)throw new Error("too few inputs")},Uo=(e,t)=>{let i=[],r=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(n=>i.push(Number(n))),r=i.length),Y({numOutputs:r,axis:t.axis,splitSizes:i})},Lo=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${V("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,Vo=e=>{let t=e.length,i=[];for(let r=0;r<t;++r){let n=e[r].setByIndices("indices","input[global_idx]");t===1?i.push(n):r===0?i.push(`if (output_number == ${r}u) { ${n} }`):r===t-1?i.push(`else { ${n} }`):i.push(`else if (output_number == ${r}) { ${n} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${i.join(`
`)}
      }`},Fr=(e,t)=>{let i=e[0].dims,r=S.size(i),n=e[0].dataType,a=S.normalizeAxis(t.axis,i.length),s=new Array(t.numOutputs),o=E("input",n,i.length),l=new Array(t.numOutputs),u=[],d=[],p=0,c=[{type:12,data:r}];for(let h=0;h<t.numOutputs;h++){p+=t.splitSizes[h],l[h]=p;let g=i.slice();g[a]=t.splitSizes[h],d.push(g),s[h]=N(`output${h}`,n,g.length),u.push({dims:d[h],dataType:e[0].dataType})}c.push({type:12,data:l},...q(i,...d));let f=h=>`
  ${h.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",l.length).declareVariables(o,...s)}
  ${Lo(l.length)}
  ${Vo(s)}

  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${o.offsetToIndices("global_idx")};
    var index = ${o.indicesGet("indices",a)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${V("uniforms.size_in_split_axis","output_number - 1u",l.length)};
      ${o.indicesSet("indices",a,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:f,getRunData:()=>({outputs:u,dispatchGroup:{x:Math.ceil(r/64)},programUniforms:c})}},Mp=(e,t)=>{No(e.inputs);let i=e.inputs.length===1?t:Uo(e.inputs,t);e.compute(Fr(e.inputs,i),{inputs:[0]})},Bp=e=>{let t=e.axis,i=e.splitSizes,r=e.numOutputs<0?i.length:e.numOutputs;if(r!==i.length)throw new Error("numOutputs and splitSizes length must be equal");return Y({axis:t,numOutputs:r,splitSizes:i})}}),qo,gi,Pp,Np=z(()=>{"use strict";W(),H(),oe(),j(),qo=(e,t)=>{let[i,r,n,a]=e,{numHeads:s,rotaryEmbeddingDim:o}=t;if(i.dims.length!==3&&i.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${i.dims.length}`);if(!S.areEqual(r.dims,[])&&!S.areEqual(r.dims,[1])&&r.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${r.dims.length}`);if(n.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${n.dims.length}`);if(a.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${a.dims.length}`);if(!S.areEqual(n.dims,a.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(o>0&&s===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let l=i.dims[0],u=i.dims[i.dims.length-2],d=n.dims[0],p=S.sizeFromDimension(i.dims,1)/u,c=o===0?n.dims[1]*2:p/s;if(o>c)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(r.dims.length===2){if(l!==r.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${r.dims[0]}`);if(u!==r.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${r.dims[1]}`)}if(c/2!==n.dims[1]&&o/2!==n.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${n.dims[1]}`);if(u>d)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported")},gi=(e,t)=>{let{interleaved:i,numHeads:r,rotaryEmbeddingDim:n,scale:a}=t,s=e[0].dims[0],o=S.sizeFromDimension(e[0].dims,1),l=e[0].dims[e[0].dims.length-2],u=o/l,d=e[2].dims[1],p=n===0?d*2:u/r,c=new Array(s,l,u/p,p-d),f=S.computeStrides(c),h=[{type:1,data:a},{type:12,data:c},{type:12,data:f},...e[0].dims.length===3?new Array({type:12,data:[o,u,p,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[o,p,l*p,1]}):[],...q(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],g=y=>{let _=E("input",e[0].dataType,e[0].dims.length),m=E("position_ids",e[1].dataType,e[1].dims.length),w=E("cos_cache",e[2].dataType,e[2].dims.length),$=E("sin_cache",e[3].dataType,e[3].dims.length),b=N("output",e[0].dataType,e[0].dims.length);return y.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:c.length},{name:"global_strides",type:"u32",length:f.length},{name:"input_output_strides",type:"u32",length:f.length}]),`
        ${y.declareVariables(_,m,w,$,b)}

        ${y.mainStart(pt)}
          let half_rotary_emb_dim = uniforms.${w.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${y.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${m.broadcastedIndicesToOffset("bsnh.xy",N("",m.type.tensor,2))};
            let position_id =
                u32(${m.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${i});
            let j = i + select(half_rotary_emb_dim, 1, ${i});
            let re = ${_.getByOffset("i")} * ${w.get("position_id","bsnh[3]")} -
                ${_.getByOffset("j")} * ${$.get("position_id","bsnh[3]")};
            ${b.setByOffset("i","re")}
            let im = ${_.getByOffset("i")} * ${$.get("position_id","bsnh[3]")} +
                ${_.getByOffset("j")} * ${w.get("position_id","bsnh[3]")};
            ${b.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${b.setByOffset("k",_.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:Y({interleaved:i}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:g,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(S.size(c)/pt)},programUniforms:h})}},Pp=(e,t)=>{qo(e.inputs,t),e.compute(gi(e.inputs,t))}}),Wo,Go,mr,Fo,Up,vf=z(()=>{"use strict";oe(),W(),pn(),Rp(),Dp(),We(),Np(),j(),Wo=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let i=e[0],r=e[1],n=e[2],a=e[3],s=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(i.dims.length!==3&&i.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let o=!1,l=i.dims[0],u=i.dims[1],d=i.dims.length===3?o?i.dims[2]/3:i.dims[2]:t.numHeads*i.dims[4],p=u,c=0,f=!r||r.dims.length===0,h=Math.floor(f?d/(t.numHeads+2*t.kvNumHeads):d/t.numHeads);f&&(d=h*t.numHeads);let g=a&&a.dims.length!==0,y=s&&s.dims.length!==0;if(g&&a.dims.length===4&&a.dims[0]===l&&a.dims[1]!==t.kvNumHeads&&a.dims[2]===t.kvNumHeads&&a.dims[3]===h)throw new Error("BSNH pastKey/pastValue is not supported");if(g&&y){if(a.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(s.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');c=a.dims[2]}else if(g||y)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let _=1;if(r&&r.dims.length>0){if(i.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(r.dims.length<3||r.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(i.dims[0]!==r.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(r.dims.length===3){if(i.dims[2]%r.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');p=r.dims[1]}else if(r.dims.length===5){if(r.dims[2]!==t.numHeads||r.dims[3]!==2||r.dims[4]!==h)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(n)throw new Error('Expect "value" be none when "key" has packed kv format.');p=r.dims[1]}else{if(r.dims[1]!==t.numHeads||r.dims[3]!==h)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');p=r.dims[2]}}else{if(i.dims.length!==3&&i.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(i.dims.length===5&&(i.dims[2]!==t.numHeads||i.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');_=3}let m=0,w=!1,$=t.kvNumHeads?h*t.kvNumHeads:d;if(n&&n.dims.length>0){if(n.dims.length!==3&&n.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(i.dims[0]!==n.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(n.dims.length===3){if(p!==n.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');$=n.dims[2]}else{if(p!==n.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');$=n.dims[1]*n.dims[3],w=!0}}let b=e.length>4?e[5]:void 0;if(b&&b.dims.length!==1&&b.dims[0]!==l)throw new Error('Input "seqlens" is expected to have 1 dimension and the same dim 0 as batch_size');return{batchSize:l,sequenceLength:u,pastSequenceLength:c,kvSequenceLength:p,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:d,vHiddenSize:$,headSize:h,vHeadSize:Math.floor($/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:m,scale:t.scale,broadcastResPosBias:!1,passPastInKv:w,qkvFormat:_}},Go=Y({perm:[0,2,1,3]}),mr=(e,t,i)=>{let r=t,n=i.kvNumHeads;return t.dims.length===3&&i.kvSequenceLength!==0&&(r=t.reshape([i.batchSize,i.kvSequenceLength,n,i.headSize]),r=e.compute(we(r,Go.perm),{inputs:[r],outputs:[-1]})[0]),r},Fo=(e,t,i,r)=>{let n=7,a=["type","type"],s=[e*t],o=e*t,l=[{type:12,data:o},{type:12,data:t},{type:12,data:e}],u=d=>{let p=E("seq_lens",i.dataType,i.dims),c=E("total_seq_lens",r.dataType,r.dims),f=N("pos_ids",n,s),h=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${d.registerUniforms(h).declareVariables(p,c,f)}
  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${c.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${p.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${f.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${f.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${f.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:a},getRunData:()=>({outputs:[{dims:s,dataType:n}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:l}),getShaderSource:u}},Up=(e,t)=>{let i=Wo(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let r=e.inputs[0],n=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,a=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,s=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,o=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,l=e.inputs.length>4?e.inputs[5]:void 0,u=e.inputs.length>5?e.inputs[6]:void 0,d=i.kvNumHeads?i.kvNumHeads:i.numHeads,p=Y({axis:2,numOutputs:3,splitSizes:[i.numHeads*i.headSize,d*i.headSize,d*i.headSize]}),[c,f,h]=!n&&!a?e.compute(Fr([r],p),{inputs:[r],outputs:[-1,-1,-1]}):[r,n,a],g,y;if(t.doRotary){let $=e.compute(Fo(i.batchSize,i.sequenceLength,l,u),{inputs:[l,u],outputs:[-1]})[0],b=e.inputs[7],v=e.inputs[8],x=Y({interleaved:t.rotaryInterleaved!==0,numHeads:i.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),I=[c,$,b,v],T=[-1];g=e.compute(gi(I,x),{inputs:I,outputs:T})[0],I.splice(0,1,f);let O=Y({interleaved:t.rotaryInterleaved!==0,numHeads:i.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});y=e.compute(gi(I,O),{inputs:I,outputs:T})[0]}let _=Bt(e,i.batchSize,i.numHeads,i.sequenceLength,i.headSize,t.doRotary?g:c,void 0,0),m=mr(e,t.doRotary?y:f,i),w=mr(e,h,i);Nt(e,_,m,w,void 0,void 0,s,o,void 0,i,l,u)}}),gr,Ho,jo,Lp,xf=z(()=>{"use strict";W(),H(),We(),j(),gr=(e,t,i,r,n,a,s,o)=>{let l=se(a),u=l===1?"f32":`vec${l}f`,d=l===1?"vec2f":`mat2x${l}f`,p=n*s,c=64;p===1&&(c=256);let f=[n,s,a/l],h=[n,s,2],g=["rank","type","type"],y=[];y.push(...q(f,h));let _=m=>{let w=E("x",t.dataType,3,l),$=E("scale",i.dataType,i.dims),b=E("bias",r.dataType,r.dims),v=N("output",1,3,2),x=[w,$,b,v];return`
  var<workgroup> workgroup_shared : array<${d}, ${c}>;
  const workgroup_size = ${c}u;
  ${m.declareVariables(...x)}
  ${m.mainStart(c)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${u}(0);
    var squared_sum = ${u}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${u}(${w.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${d}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${qe("workgroup_shared[0][0]",l)} / f32(hight * ${l});
      let squared_sum_final = ${qe("workgroup_shared[0][1]",l)} / f32(hight * ${l});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${o}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${l};${o};${c}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:h,dataType:1}],dispatchGroup:{x:p},programUniforms:y}),getShaderSource:_},{inputs:[t,i,r],outputs:[-1]})[0]},Ho=(e,t,i)=>{let r=t[0].dims,n=r,a=2,s=r[0],o=r[1],l=S.sizeFromDimension(r,a),u=se(l),d=S.size(n)/u,p=gr(e,t[0],t[1],t[2],s,l,o,i.epsilon),c=[s,o,l/u],f=[s,o],h=["type","none"],g=y=>{let _=E("x",t[0].dataType,c.length,u),m=E("scale_shift",1,f.length,2),w=N("output",t[0].dataType,c.length,u),$=[_,m,w];return`
  ${y.registerUniform("output_size","u32").declareVariables(...$)}
  ${y.mainStart()}
  ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${w.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${m.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${_.getByOffset("global_idx")} * ${w.type.value}(scale_shift.x) + ${w.type.value}(scale_shift.y);
      ${w.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${u}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:[{type:12,data:d},...q(c,f,c)]}),getShaderSource:g},{inputs:[t[0],p]})},jo=(e,t,i)=>{let r=t[0].dims,n=r,a=r[0],s=r[r.length-1],o=S.sizeFromDimension(r,1)/s,l=se(s),u=S.size(n)/l,d=[{type:12,data:o},{type:12,data:Math.floor(s/l)}],p=["type","type"],c=!1,f=[0,r.length-1];for(let _=0;_<r.length-2;_++)c=c||r[_+1]!==1,f.push(_+1);c=c&&r[r.length-1]!==1;let h=c?e.compute(we(e.inputs[0],f),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:r.length},(_,m)=>r[f[m]])),g=gr(e,h,t[1],t[2],a,o,s,i.epsilon),y=_=>{let m=ue(t[0].dataType),w=l===1?"vec2f":`mat${l}x2f`,$=x=>{let I=x===0?"x":"y",T=l===1?"f32":`vec${l}f`;switch(l){case 1:return`${m}(${T}(scale.${I}))`;case 2:return`vec2<${m}>(${T}(scale[0].${I}, scale[1].${I}))`;case 4:return`vec4<${m}>(${T}(scale[0].${I}, scale[1].${I}, scale[2].${I}, scale[3].${I}))`;default:throw new Error(`Not supported compoents ${l}`)}},b=E("input",t[0].dataType,t[0].dims,l),v=N("output",t[0].dataType,n,l);return`
  @group(0) @binding(0) var<storage, read> input : array<${b.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${w}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${v.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${_.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${$(0)}, ${$(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${l}`,inputDependencies:p},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d}),getShaderSource:y},{inputs:[t[0],g]})},Lp=(e,t)=>{t.format==="NHWC"?jo(e,e.inputs,t):Ho(e,e.inputs,t)}}),Ko,Xo,Vp,If=z(()=>{"use strict";W(),H(),j(),Ko=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},Xo=(e,t,i)=>{let r=t.simplified,n=e[0].dims,a=e[1],s=!r&&e[2],o=n,l=S.normalizeAxis(t.axis,n.length),u=S.sizeToDimension(n,l),d=S.sizeFromDimension(n,l),p=S.size(a.dims),c=s?S.size(s.dims):0;if(p!==d||s&&c!==d)throw new Error(`Size of X.shape()[axis:] == ${d}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${p} and bias size of ${c}`);let f=[];for(let b=0;b<n.length;++b)b<l?f.push(n[b]):f.push(1);let h=se(d),g=["type","type"],y=[{type:12,data:u},{type:1,data:d},{type:12,data:Math.floor(d/h)},{type:1,data:t.epsilon}];s&&g.push("type");let _=i>1,m=i>2,w=b=>{let v=ue(e[0].dataType),x=[E("x",e[0].dataType,e[0].dims,h),E("scale",a.dataType,a.dims,h)];s&&x.push(E("bias",s.dataType,s.dims,h)),x.push(N("output",e[0].dataType,o,h)),_&&x.push(N("mean_data_output",1,f)),m&&x.push(N("inv_std_output",1,f));let I=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${b.registerUniforms(I).declareVariables(...x)}
  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${Dr("f32",h)};
    var mean_square_vector = ${Dr("f32",h)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${ut(v,h,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${qe("mean_vector",h)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${qe("mean_square_vector",h)} / uniforms.norm_size ${r?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${ut(v,h,"x[j + offset]")};
      let f32scale = ${ut(v,h,"scale[j]")};
      output[j + offset] = ${x[0].type.value}((f32input ${r?"":"- mean"}) * inv_std_dev * f32scale
        ${s?`+ ${ut(v,h,"bias[j]")}`:""}
      );
    }

    ${_?"mean_data_output[global_idx] = mean":""};
    ${m?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},$=[{dims:o,dataType:e[0].dataType}];return _&&$.push({dims:f,dataType:1}),m&&$.push({dims:f,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${h};${i};${r}`,inputDependencies:g},getRunData:()=>({outputs:$,dispatchGroup:{x:Math.ceil(u/64)},programUniforms:y}),getShaderSource:w}},Vp=(e,t)=>{Ko(e.inputs),e.compute(Xo(e.inputs,t,e.outputCount))}}),Zo,qp,Sf=z(()=>{"use strict";H(),gn(),_n(),Zo=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},qp=e=>{Zo(e.inputs);let t=dt.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let i=t[t.length-1],r=e.inputs[0].dims[e.inputs[0].dims.length-1];if(i<8&&r<8)e.compute(mn(e.inputs,{activation:""},t));else{let n=t[t.length-2],a=S.size(e.inputs[0].dims.slice(0,-2)),s=S.size(e.inputs[1].dims.slice(0,-2));if(a!==1&&n===1&&s===1){let o=e.inputs[0].reshape([1,a,r]),l=e.inputs[1].reshape([1,r,i]),u=[1,a,i],d=[o,l];e.compute(mi(d,{activation:""},t,u),{inputs:d})}else e.compute(mi(e.inputs,{activation:""},t))}}}),Qo,Yo,Jo,Wp,Gp,Tf=z(()=>{"use strict";W(),H(),oe(),j(),Qo=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let i=e[0],r=i.dims.length;if(i.dims[r-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let n=Math.floor((t.k+t.blockSize-1)/t.blockSize),a=t.blockSize/8*t.bits,s=e[1];if(!S.areEqual(s.dims,[t.n,n,a]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let o=e[2].dims;if(S.size(o)!==t.n*n)throw new Error("scales input size error.");if(e.length===4){let l=e[3].dims,u=t.n*(t.bits===8?n:Math.floor((n*t.bits+7)/8));if(S.size(l)!==u)throw new Error("zeroPoints input size error.")}},Yo=(e,t)=>{let i=e[0].dims,r=i.length,n=i[r-2],a=t.k,s=t.n,o=i.slice(0,r-2),l=S.size(o),u=e[1].dims[2]/4,d=e[0].dataType,p=se(t.k),c=se(u),f=se(s),h=o.concat([n,s]),g=n>1&&s/f%2===0?2:1,y=S.size(h)/f/g,_=64,m=[],w=[l,n,a/p],$=S.convertShape(e[1].dims).slice();$.splice(-1,1,u/c),m.push(...q(w)),m.push(...q($)),m.push(...q(e[2].dims)),e.length===4&&m.push(...q(S.convertShape(e[3].dims)));let b=[l,n,s/f];m.push(...q(b));let v=x=>{let I=w.length,T=E("a",e[0].dataType,I,p),O=E("b",12,$.length,c),D=E("scales",e[2].dataType,e[2].dims.length),R=[T,O,D],A=e.length===4?E("zero_points",12,e[3].dims.length):void 0;A&&R.push(A);let k=b.length,B=N("output",e[0].dataType,k,f),U=ue(e[0].dataType),P=(()=>{switch(p){case 1:return`array<${U}, 8>`;case 2:return`mat4x2<${U}>`;case 4:return`mat2x4<${U}>`;default:throw new Error(`${p}-component is not supported.`)}})(),K=()=>{let C=`
          // reuse a data
            var input_offset = ${T.indicesToOffset(`${T.type.indices}(batch, row, word_offset)`)};
            var a_data: ${P};
            for (var j: u32 = 0; j < ${8/p}; j++) {
              a_data[j] = ${T.getByOffset("input_offset")};
              input_offset++;
            }
          `;for(let M=0;M<f*g;M++)C+=`
            b_value = ${c===1?`b${M}_data`:`b${M}_data[i]`};
            b_value_lower = unpack4xU8(b_value & b_mask);
            b_value_upper = unpack4xU8((b_value >> 4) & b_mask);
            b_quantized_values = ${P}(${Array.from({length:4},(F,Z)=>`${U}(b_value_lower[${Z}]), ${U}(b_value_upper[${Z}])`).join(", ")});
            b_dequantized_values = ${p===1?`${P}(${Array.from({length:8},(F,Z)=>`(b_quantized_values[${Z}] - ${A?`zero_point${M}`:"zero_point"}) * scale${M}`).join(", ")});`:`(b_quantized_values - ${P}(${Array(8).fill(`${A?`zero_point${M}`:"zero_point"}`).join(",")})) * scale${M};`};
            workgroup_shared[local_id.x * ${g} + ${Math.floor(M/f)}]${f>1?`[${M%f}]`:""} += ${Array.from({length:8/p},(F,Z)=>`${p===1?`a_data[${Z}] * b_dequantized_values[${Z}]`:`dot(a_data[${Z}], b_dequantized_values[${Z}])`}`).join(" + ")};
          `;return C},L=()=>{let C=`
            var col_index = col * ${f};
            ${A?`
            let zero_point_bytes_per_col = (nBlocksPerCol + 1) / 2;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${U}(8);`}
            `;for(let M=0;M<f*g;M++)C+=`
            let scale${M} = ${D.getByOffset("col_index * nBlocksPerCol + block")};
            ${A?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block >> 0x1u);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            zero_point_word = ${A.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${M} = ${U}((zero_point_word) & 0xFu);`:""}
            col_index += 1;`;return C},te=()=>{let C=`col_index = col * ${f};`;for(let M=0;M<f*g;M++)C+=`
            let b${M}_data = ${O.getByIndices(`${O.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return C+=`
            var b_value: u32;
            let b_mask: u32 = 0x0F0F0F0Fu;
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${P};
            var b_dequantized_values: ${P};`,C};return`
        var<workgroup> workgroup_shared: array<${B.type.value}, ${g*_}>;
        ${x.declareVariables(...R,B)}
        ${x.mainStart([_,1,1])}
          let output_indices = ${B.offsetToIndices(`(global_idx / ${_}) * ${g}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${_}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/p};
            ${L()}
            for (var word: u32 = 0; word < ${u}; word += ${c}) {
              ${te()}
              for (var i: u32 = 0; i < ${c}; i++) {
                ${K()}
                word_offset += ${8/p};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${g}) {
            var output_value: ${B.type.value} = ${B.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${_}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${g};
            }
            ${B.setByIndices(`${B.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${p};${c};${f};${g};${_}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:h,dataType:d}],dispatchGroup:{x:y},programUniforms:m}),getShaderSource:v}},Jo=(e,t)=>{let i=e[0].dims,r=i.length,n=i[r-2],a=t.k,s=t.n,o=i.slice(0,r-2),l=S.size(o),u=e[1].dims[2]/4,d=e[0].dataType,p=se(t.k),c=se(u),f=o.concat([n,s]),h=128,g=s%8===0?8:s%4===0?4:1,y=h/g,_=y*c*8,m=_/p,w=_/t.blockSize,$=S.size(f)/g,b=[],v=[l,n,a/p],x=S.convertShape(e[1].dims).slice();x.splice(-1,1,u/c),b.push(...q(v)),b.push(...q(x)),b.push(...q(e[2].dims)),e.length===4&&b.push(...q(S.convertShape(e[3].dims)));let I=[l,n,s];b.push(...q(I));let T=O=>{let D=v.length,R=E("a",e[0].dataType,D,p),A=E("b",12,x.length,c),k=E("scales",e[2].dataType,e[2].dims.length),B=[R,A,k],U=e.length===4?E("zero_points",12,e[3].dims.length):void 0;U&&B.push(U);let P=I.length,K=N("output",e[0].dataType,P),L=ue(e[0].dataType),te=()=>{switch(p){case 1:return`
          let a_data0 = vec4<${L}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${L}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${L}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${L}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${p}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${R.type.value}, ${m}>;
        var<workgroup> inter_results: array<array<${K.type.value}, ${y}>, ${g}>;
        ${O.declareVariables(...B,K)}
        ${O.mainStart([y,g,1])}
          let output_indices = ${K.offsetToIndices(`workgroup_index * ${g}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${w} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${m};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${m}; a_offset += ${h})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${R.getByIndices(`${R.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${R.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${w} + local_id.x;
            ${U?`
            let zero_point_bytes_per_col = (n_blocks_per_col + 1) / 2;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block >> 0x1u);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            let zero_point_word = ${U.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${L}((zero_point_word) & 0xFu);`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${L}(8);`}
            let scale = ${k.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${A.getByIndices(`${A.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/p};
            for (var i: u32 = 0; i < ${c}; i++) {
              ${te()}
              let b_value = ${c===1?"b_data":"b_data[i]"};
              let b_value_lower = unpack4xU8(b_value & 0x0F0F0F0Fu);
              let b_value_upper = unpack4xU8((b_value >> 4) & 0x0F0F0F0Fu);
              let b_quantized_values = mat2x4<${L}>(${Array.from({length:4},(C,M)=>`${L}(b_value_lower[${M}]), ${L}(b_value_upper[${M}])`).join(", ")});
              let b_dequantized_values = (b_quantized_values - mat2x4<${L}>(${Array(8).fill("zero_point").join(",")})) * scale;
              inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(C,M)=>`${`dot(a_data${M}, b_dequantized_values[${M}])`}`).join(" + ")};
              word_offset += ${8/p};
            }
            workgroupBarrier();
          }

          if (local_idx < ${g}) {
            var output_value: ${K.type.value} = ${K.type.value}(0);
            for (var b = 0u; b < ${y}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${K.setByIndices(`${K.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${p};${c};${y};${g}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:f,dataType:d}],dispatchGroup:{x:$},programUniforms:b}),getShaderSource:T}},Wp=(e,t)=>{Qo(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(Jo(e.inputs,t)):e.compute(Yo(e.inputs,t))},Gp=e=>Y(e)}),el,tl,il,rl,nl,al,sl,ol,Fp,Ef=z(()=>{"use strict";W(),H(),j(),el=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},tl=(e,t,i)=>{let r="";for(let n=t-1;n>=0;--n)r+=`
            k = i32(${e.indicesGet("indices",n)}) - ${V("uniforms.pads",n,i)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${V("uniforms.x_shape",n,t)})) {
              break;
            }
            offset += k * i32(${V("uniforms.x_strides",n,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${r}
            value = x[offset];
          }
      `},il=(e,t,i)=>{let r="";for(let n=t-1;n>=0;--n)r+=`
                k = i32(${e.indicesGet("indices",n)}) - ${V("uniforms.pads",n,i)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${V("uniforms.x_shape",n,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${V("uniforms.x_shape",n,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${V("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${r}
              value = x[offset];
          `},rl=(e,t,i)=>{let r="";for(let n=t-1;n>=0;--n)r+=`
                k = i32(${e.indicesGet("indices",n)}) - ${V("uniforms.pads",n,i)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${V("uniforms.x_shape",n,t)})) {
                  k = i32(${V("uniforms.x_shape",n,t)}) - 1;
                }
                offset += k * i32(${V("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${r}
              value = x[offset];
          `},nl=(e,t,i)=>{let r="";for(let n=t-1;n>=0;--n)r+=`
                k = i32(${e.indicesGet("indices",n)}) - ${V("uniforms.pads",n,i)};
                if (k < 0)  {
                  k += i32(${V("uniforms.x_shape",n,t)}]);
                }
                if (k >= i32(${V("uniforms.x_shape",n,t)})) {
                  k -= i32(${V("uniforms.x_shape",n,t)});
                }
                offset += k * i32(${V("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${r}
              value = x[offset];
          `},al=(e,t,i)=>{switch(i.mode){case 0:return tl(e,t,i.pads.length);case 1:return il(e,t,i.pads.length);case 2:return rl(e,t,i.pads.length);case 3:return nl(e,t,i.pads.length);default:throw new Error("Invalid mode")}},sl=(e,t)=>{let i=S.padShape(e[0].dims.slice(),t.pads),r=e[0].dims,n=S.size(i),a=[{type:12,data:n},{type:6,data:t.pads}],s=e.length>=3&&e[2].data;t.mode===0&&a.push({type:s?e[2].dataType:1,data:t.value}),a.push(...q(e[0].dims,i));let o=["rank"],l=u=>{let d=N("output",e[0].dataType,i.length),p=E("x",e[0].dataType,r.length),c=p.type.value,f=al(d,r.length,t),h=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&h.push({name:"constant_value",type:s?c:"f32"}),`
            ${u.registerUniforms(h).declareVariables(p,d)}
            ${u.mainStart()}
            ${u.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${d.offsetToIndices("global_idx")};

            var value = ${c}(0);
            ${f}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${s}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(S.size(i)/64)},programUniforms:a}),getShaderSource:l}},ol=(e,t)=>{if(e.length>1){let i=e[1].getBigInt64Array(),r=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,n=e[0].dims.length,a=new Int32Array(2*n).fill(0);if(e.length>=4){let o=e[3].getBigInt64Array();for(let l=0;l<o.length;l++)a[Number(o[l])]=Number(i[l]),a[Number(o[l])+n]=Number(i[l+o.length])}else i.forEach((o,l)=>a[Number(l)]=Number(o));let s=[];return a.forEach(o=>s.push(o)),{mode:t.mode,value:r,pads:s}}else return t},Fp=(e,t)=>{el(e.inputs);let i=ol(e.inputs,t);e.compute(sl(e.inputs,i),{inputs:[0]})}}),kt,_r,yr,wr,$r,ll,ul,br,vr,Hp,jp,xr,Kp,Xp,Ir,Zp,Qp,Yp,Jp,kf=z(()=>{"use strict";ve(),W(),H(),j(),kt=e=>{if(J.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},_r=(e,t,i)=>{let r=t.format==="NHWC",n=e.dims.slice();r&&n.splice(1,0,n.pop());let a=Object.hasOwnProperty.call(t,"dilations"),s=t.kernelShape.slice(),o=t.strides.slice(),l=a?t.dilations.slice():[],u=t.pads.slice();hi.adjustPoolAttributes(i,n,s,o,l,u);let d=hi.computePoolOutputShape(i,n,o,l,s,u,t.autoPad),p=Object.assign({},t);a?Object.assign(p,{kernelShape:s,strides:o,pads:u,dilations:l,cacheKey:t.cacheKey}):Object.assign(p,{kernelShape:s,strides:o,pads:u,cacheKey:t.cacheKey});let c=d.slice();return c.push(c.splice(1,1)[0]),[p,r?c:d]},yr=(e,t)=>{let i=t.format==="NHWC",r=S.size(e),n=S.size(t.kernelShape),a=[{type:12,data:r},{type:12,data:n}],s=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let o=t.kernelShape[t.kernelShape.length-1],l=t.strides[t.strides.length-1],u=t.pads[t.pads.length/2-1],d=t.pads[t.pads.length-1],p=!!(u+d);a.push({type:12,data:o},{type:12,data:l},{type:12,data:u},{type:12,data:d}),s.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let c=!1;if(t.kernelShape.length===2){let f=t.kernelShape[t.kernelShape.length-2],h=t.strides[t.strides.length-2],g=t.pads[t.pads.length/2-2],y=t.pads[t.pads.length-2];c=!!(g+y),a.push({type:12,data:f},{type:12,data:h},{type:12,data:g},{type:12,data:y}),s.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[a,s,!0,p,c]}else{if(i)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let o=S.computeStrides(t.kernelShape);a.push({type:12,data:o},{type:12,data:t.pads},{type:12,data:t.strides}),s.push({name:"kernelStrides",type:"u32",length:o.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let l=t.pads.reduce((u,d)=>u+d);return[a,s,!!l,!1,!1]}},wr=(e,t,i,r,n,a,s,o,l,u,d,p)=>{let c=n.format==="NHWC",f=t.type.value,h=N("output",t.type.tensor,r);if(n.kernelShape.length<=2){let g="",y="",_="",m=i-(c?2:1);if(d?g=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${m}] = indices[${m}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${m}] < 0 || xIndices[${m}]
                      >= uniforms.x_shape[${m}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${a}
                }`:g=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${m}] = indices[${m}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${a}
                }`,n.kernelShape.length===2){let w=i-(c?3:2);p?y=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${w}] = indices[${w}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${w}] < 0 || xIndices[${w}] >= uniforms.x_shape[${w}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:y=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${w}] = indices[${w}] * uniforms.sh - uniforms.phStart + j;
                `,_=`
              }
            `}return`
            ${e.registerUniforms(l).declareVariables(t,h)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${h.offsetToIndices("global_idx")};
              var xIndices = ${h.offsetToIndices("global_idx")};

              var value = ${f}(${o});
              var pad = 0;
              ${y}
              ${g}
              ${_}
              ${s}

              output[global_idx] = value;
            }`}else{if(c)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let g=n.kernelShape.length,y=n.pads.length,_="";return u?_=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${a}
              }`:_=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${a}
            `,`
            ${e.registerUniforms(l).declareVariables(t,h)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${h.offsetToIndices("global_idx")};
              var xIndices = ${h.offsetToIndices("global_idx")};

              var offsets: array<u32, ${g}>;

              var value = ${f}(${o});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${g-1}u; j++) {
                  offsets[j] = offset / ${V("uniforms.kernelStrides","j",g)};
                  offset -= offsets[j] * ${V("uniforms.kernelStrides","j",g)};
                }
                offsets[${g-1}] = offset;

                isPad = false;
                for (var j = ${i-g}u; j < ${i}u; j++) {
                  xIndices[j] = indices[j] * ${V("uniforms.strides",`j - ${i-g}u`,g)}
                    + offsets[j - ${i-g}u] - ${V("uniforms.pads","j - 2u",y)};
                  ${_}
              }
              ${s}

              output[global_idx] = value;
            }`}},$r=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,ll=e=>`${$r(e)};${e.countIncludePad}`,ul=e=>`${$r(e)};${e.storageOrder};${e.dilations}`,br=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),vr=(e,t,i,r)=>{let[n,a]=_r(t,r,i),s=E("x",t.dataType,t.dims.length),o=s.type.value,l="value += x_val;",u="";n.countIncludePad?u+=`value /= ${o}(uniforms.kernelSize);`:u+=`value /= ${o}(i32(uniforms.kernelSize) - pad);`;let[d,p,c,f,h]=yr(a,n);d.push(...q(t.dims,a));let g=["rank"];return{name:e,shaderCache:{hint:`${r.cacheKey};${c};${f};${h}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(S.size(a)/64)},programUniforms:d}),getShaderSource:y=>wr(y,s,t.dims.length,a.length,n,l,u,0,p,c,f,h)}},Hp=e=>{let t=e.count_include_pad!==0,i=br(e);if(i.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");let r={countIncludePad:t,...i,cacheKey:""};return{...r,cacheKey:ll(r)}},jp=(e,t)=>{kt(e.inputs),e.compute(vr("AveragePool",e.inputs[0],!1,t))},xr={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Kp=e=>{let t=e.format;return{format:t,...xr,cacheKey:t}},Xp=(e,t)=>{kt(e.inputs),e.compute(vr("GlobalAveragePool",e.inputs[0],!0,t))},Ir=(e,t,i,r)=>{let[n,a]=_r(t,r,i),s=`
      value = max(x_val, value);
    `,o="",l=E("x",t.dataType,t.dims.length),u=["rank"],[d,p,c,f,h]=yr(a,n);return d.push(...q(t.dims,a)),{name:e,shaderCache:{hint:`${r.cacheKey};${c};${f};${h}`,inputDependencies:u},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(S.size(a)/64)},programUniforms:d}),getShaderSource:g=>wr(g,l,t.dims.length,a.length,n,s,o,t.dataType===10?-65504:-1e5,p,c,f,h)}},Zp=(e,t)=>{kt(e.inputs),e.compute(Ir("MaxPool",e.inputs[0],!1,t))},Qp=e=>{let t=e.storage_order,i=e.dilations,r=br(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(r.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");let n={storageOrder:t,dilations:i,...r,cacheKey:""};return{...n,cacheKey:ul(n)}},Yp=e=>{let t=e.format;return{format:t,...xr,cacheKey:t}},Jp=(e,t)=>{kt(e.inputs),e.compute(Ir("GlobalMaxPool",e.inputs[0],!0,t))}}),dl,pl,ec,tc,Cf=z(()=>{"use strict";W(),H(),oe(),j(),dl=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[0].dataType===6&&e.length>2)throw new Error("In the case of dequantizing int32 there is no zero point.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((i,r)=>i===e[2].dims[r]).reduce((i,r)=>i&&r,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((n,a)=>a===t.axis||n===e[0].dims[a]).reduce((n,a)=>n&&a,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let i=e[0].dims[t.axis],r=e[1].dims[t.axis];if(t.blockSize<Math.ceil(i/r)||t.blockSize>Math.ceil(i/(r-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},pl=(e,t)=>{let i=S.normalizeAxis(t.axis,e[0].dims.length),r=e[0].dataType,n=r===3,a=e[0].dims,s=e[1].dataType,o=S.size(a),l=r===3||r===2,u=l?[Math.ceil(S.size(e[0].dims)/4)]:e[0].dims,d=e[1].dims,p=e.length>2?e[2]:void 0,c=p?l?[Math.ceil(S.size(p.dims)/4)]:p.dims:void 0,f=d.length===0||d.length===1&&d[0]===1,h=f===!1&&d.length===1,g=se(o),y=f&&(!l||g===4),_=y?g:1,m=y&&!l?g:1,w=E("input",l?12:r,u.length,m),$=E("scale",s,d.length),b=p?E("zero_point",l?12:r,c.length):void 0,v=N("output",s,a.length,_),x=[w,$];b&&x.push(b);let I=[u,d];p&&I.push(c);let T=[{type:12,data:o/_},{type:12,data:i},{type:12,data:t.blockSize},...q(...I,a)],O=D=>{let R=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${D.registerUniforms(R).declareVariables(...x,v)}
      ${D.mainStart()}
          ${D.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${v.offsetToIndices("global_idx")};

          // Set input x
          ${l?`
            let input = ${w.getByOffset("global_idx / 4")};
            let x_vec = ${n?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${_===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${w.getByOffset("global_idx")};`};

          // Set scale input
          ${f?`let scale_value= ${$.getByOffset("0")}`:h?`
            let scale_index = ${v.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${$.getByOffset("scale_index")};`:`
            var scale_indices: ${$.type.indices} = output_indices;
            let index = ${$.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${$.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${$.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${b?f?l?`
                let zero_point_input = ${b.getByOffset("0")};
                let zero_point_vec =  ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${b.getByOffset("0")}`:h?l?`
                let zero_point_index = ${v.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${b.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${v.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${b.getByOffset("zero_point_index")};`:l?`
                let zero_point_offset = ${$.indicesToOffset("scale_indices")};
                let zero_point_input = ${b.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${b.getByIndices("scale_indices")};`:`let zero_point_value = ${l?n?"i32":"u32":w.type.value}(0);`};
      // Compute and write output
      ${v.setByOffset("global_idx",`${v.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:b?["rank","rank","rank"]:["rank","rank"]},getShaderSource:O,getRunData:()=>({outputs:[{dims:a,dataType:s}],dispatchGroup:{x:Math.ceil(o/_/64),y:1,z:1},programUniforms:T})}},ec=(e,t)=>{dl(e.inputs,t),e.compute(pl(e.inputs,t))},tc=e=>Y({axis:e.axis,blockSize:e.blockSize})}),cl,hl,ic,zf=z(()=>{"use strict";ve(),W(),j(),cl=(e,t,i)=>{let r=e===t,n=e<t&&i<0,a=e>t&&i>0;if(r||n||a)throw new Error("Range these inputs' contents are invalid.")},hl=(e,t,i,r)=>{let n=Math.abs(Math.ceil((t-e)/i)),a=[n],s=n,o=[{type:12,data:s},{type:r,data:e},{type:r,data:i},...q(a)],l=u=>{let d=N("output",r,a.length),p=d.type.value,c=[{name:"outputSize",type:"u32"},{name:"start",type:p},{name:"delta",type:p}];return`
        ${u.registerUniforms(c).declareVariables(d)}
        ${u.mainStart()}
        ${u.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${p}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${r}`},getShaderSource:l,getRunData:()=>({outputs:[{dims:a,dataType:r}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:o})}},ic=e=>{let t=0,i=0,r=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],i=e.inputs[1].getInt32Array()[0],r=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],i=e.inputs[1].getFloat32Array()[0],r=e.inputs[2].getFloat32Array()[0]),J.webgpu.validateInputContent&&cl(t,i,r),e.compute(hl(t,i,r,e.inputs[0].dataType),{inputs:[]})}}),fl,ml,rc,nc,Of=z(()=>{"use strict";W(),H(),oe(),j(),fl=(e,t,i,r)=>{if(e!=="none"&&r!=="i32"&&r!=="u32"&&r!=="f32")throw new Error(`Input ${r} is not supported with reduction ${e}.`);let n=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,a=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${i};`;case"add":return r==="i32"||r==="u32"?`atomicAdd(&${t}, bitcast<${r}>(${i}));`:`
              ${n}bitcast<${r}>(oldValue) + (${i})${a}`;case"max":return r==="i32"||r==="u32"?`atomicMax(&${t}, bitcast<${r}>(${i}));`:`
                ${n}max(bitcast<f32>(oldValue), (${i}))${a}`;case"min":return r==="i32"||r==="u32"?`atomicMin(&${t}, bitcast<${r}>(${i}));`:`${n}min(bitcast<${r}>(oldValue), (${i}))${a}`;case"mul":return`${n}(bitcast<${r}>(oldValue) * (${i}))${a}`;default:throw new Error(`Reduction ${e} is not supported.`)}},ml=(e,t)=>{let i=e[0].dims,r=e[1].dims,n=i,a=1,s=Math.ceil(S.sizeToDimension(r,r.length-1)/a),o=r[r.length-1],l=S.sizeFromDimension(i,o),u=[{type:12,data:s},{type:12,data:o},{type:12,data:l},...q(e[1].dims,e[2].dims,n)],d=p=>{let c=E("indices",e[1].dataType,e[1].dims.length),f=E("updates",e[2].dataType,e[2].dims.length,a),h=t.reduction!=="none"&&t.reduction!==""?Au("output",e[0].dataType,n.length):N("output",e[0].dataType,n.length,a);return`
      ${p.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(c,f,h)}
      ${p.mainStart()}
        ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${fl(t.reduction,"output[data_offset + i]","value",h.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:u}),getShaderSource:d}},rc=e=>Y({reduction:e.reduction}),nc=(e,t)=>{e.compute(ml(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),gl,_l,yl,Sr,wl,$l,bl,vl,xl,Il,Sl,Tl,Tr,El,kl,Cl,zl,Ol,ac,sc,Af=z(()=>{"use strict";W(),H(),oe(),j(),gl=(e,t)=>{if(e.every(i=>i>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},_l=(e,t,i)=>{t.every(n=>n>=0&&n<i||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let r=new Array(i).fill(1);return t.forEach((n,a)=>r[n]=e[a]),r},yl=(e,t,i,r,n,a)=>{let[s,o,l]=i>10?[1,2,3]:[-1,e.length>1?1:-1,-1],u=e[0].dims.length;if(s>0&&e.length>s&&e[s].dims.length>0)e[s].getFloat32Array().forEach(d=>a.push(d));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0){if(e[o].getFloat32Array().forEach(d=>r.push(d)),r.length!==0&&r.length!==u&&i>=18&&r.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");gl(r,t),t.axes.length>0&&_l(r,t.axes,u).forEach((d,p)=>r[p]=d)}if(l>0&&e.length>l&&e[l].dims.length===1&&e[l].dims[0]>0&&(e[l].getBigInt64Array().forEach(d=>n.push(Number(d))),n.length!==0&&n.length!==u&&i>=18&&n.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(r.length!==0&&r.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(n.length!==0&&n.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof r<"u"&&typeof n<"u"&&r.length>0&&n.length>u)throw new Error("Resize requires only of scales or sizes to be specified")},Sr=(e,t,i,r)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${r}(big / (${i}));
  let fract = ${r}(big % (${i})) / ${r}(${i});
  return whole + fract;
`,wl=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${Sr("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${Sr("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",$l=(e,t,i)=>`fn getNearestPixelFromOriginal(xOriginal: ${i}, isDownSample: bool) -> ${i} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";case"simple":default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",bl=(e,t,i)=>{let r=new Array(i).fill(0).concat(new Array(i).fill(1)),n=e.length===0?r:e.slice();return t.length>0?(t.forEach((a,s)=>{r[a]=n[s],r[s+i]=n[t.length+s]}),r):n},vl=(e,t,i,r)=>{let n=[];if(i.length>0)if(r.length>0){if(e.forEach(a=>n.push(a)),Math.max(...r)>e.length)throw new Error("axes is out of bound");r.forEach((a,s)=>n[a]=i[s])}else i.forEach(a=>n.push(a));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");n=e.map((a,s)=>Math.round(a*t[s]))}return n},xl=(e,t,i)=>{let r=(()=>{switch(i.keepAspectRatioPolicy){case"not_larger":return i.axes.length>0?Math.min(...i.axes.map(a=>t[a]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return i.axes.length>0?Math.max(...i.axes.map(a=>t[a]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${i.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let n=e.slice();return i.axes.length>0?(i.axes.forEach(a=>t[a]=r),i.axes.forEach(a=>n[a]=Math.round(e[a]*t[a]))):(t.fill(r,0,t.length),n.forEach((a,s)=>n[s]=Math.round(a*t[s]))),n},Il=(e,t,i,r,n)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${i.length}> {
      var original_indices: array<${e.type.value}, ${i.length}>;
      for (var i:u32 = 0; i < ${i.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${V("uniforms.scales","i",r)};
        var roi_low = ${V("uniforms.roi","i",n)};
        var roi_hi = ${V("uniforms.roi",`i + ${t.length}`,n)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${V("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${V("uniforms.output_shape","i",i.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,Sl=(e,t,i,r,n,a,s)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${V("uniforms.scales","i",n)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${V("uniforms.roi","i",a)};
          var roi_hi = ${V("uniforms.roi",`i + ${i.length}`,a)};
          var input_shape_i = ${V("uniforms.input_shape","i",i.length)};
          var output_shape_i = ${V("uniforms.output_shape","i",r.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${s} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,Tl=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${V("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,Tr=(e,t,i,r)=>e.rank>r?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",i,"batch")};
`:"",El=(e,t,i,r,n)=>{let[a,s,o,l]=i.length===2?[-1,0,1,-1]:[0,2,3,1],u=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${u} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(row, ${i[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(col, ${i[o]} - 1))`)};
      ${Tr(e,l,a,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${u} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${u} = originalIndices[${s}];
      var col:${u} = originalIndices[${o}];
      ${r?`if (row < 0 || row > (${i[s]} - 1) || col < 0 || col > (${i[o]} - 1)) {
        return ${n};
      }`:""};
      row = max(0, min(row, ${i[s]} - 1));
      col = max(0, min(col, ${i[o]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${i.length>2?`u32(originalIndices[${l}])`:"0"};
      var batch: u32 =  ${i.length>2?`u32(originalIndices[${a}])`:"0"};
      var x11: ${u} = getInputValue(batch, channel, row1, col1);
      var x12: ${u} = getInputValue(batch, channel, row1, col2);
      var x21: ${u} = getInputValue(batch, channel, row2, col1);
      var x22: ${u} = getInputValue(batch, channel, row2, col2);
      var dx1: ${u} = abs(row - ${u}(row1));
      var dx2: ${u} = abs(${u}(row2) - row);
      var dy1: ${u} = abs(col - ${u}(col1));
      var dy2: ${u} = abs(${u}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},kl=(e,t,i,r,n,a,s,o,l,u)=>{let d=i.length===2,p=!0,[c,f]=d?[0,1]:p?[2,3]:[1,2],h=e.type.value,g=y=>{let _=y===c?"row":"col";return`
      fn ${_}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${h} {
        var output_index = ${t.indicesGet("output_indices",y)};
        var originalIdx: ${h} = getOriginalCoordinateFromResizedCoordinate(output_index, ${n[y]},
        ${r[y]}, ${i[y]}, ${a[y]}, ${a[y]} + ${i.length});
        var fractOriginalIdx: ${h} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${o} && (originalIdx < 0 || originalIdx > (${i[y]} - 1))) {
          return ${l};
        }
        var data: array<${h}, 4> = array<${h}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${_}: ${h} = originalIdx + ${h}(i);
          if (${_} < 0 || ${_} >= ${i[y]}) {
            ${u?`coefs[i + 1] = 0.0;
                        continue;`:o?`return ${l};`:`${_} = max(0, min(${_}, ${i[y]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",y,`u32(${_})`)};
          data[i + 1] = ${y===c?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${g(c)};
    ${g(f)};
  fn getCubicInterpolationCoefs(s: ${h}) -> array<${h}, 4> {
    var absS = abs(s);
    var coeffs: array<${h}, 4> = array<${h}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${h} = 1.0 - absS;
    var twoMinusAbsS: ${h} = 2.0 - absS;
    var onePlusAbsS: ${h} = 1.0 + absS;
    coeffs[0] = ((${s} * onePlusAbsS - 5 * ${s}) * onePlusAbsS + 8 * ${s}) * onePlusAbsS - 4 * ${s};
    coeffs[1] = ((${s} + 2) * absS - (${s} + 3)) * absS * absS + 1;
    coeffs[2] = ((${s} + 2) * oneMinusAbsS - (${s} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${s} * twoMinusAbsS - 5 * ${s}) * twoMinusAbsS + 8 * ${s}) * twoMinusAbsS - 4 * ${s};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${h}, 4>, coefs: array<${h}, 4>) -> ${h} {
    var coefsSum: ${h} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${h} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},Cl=(e,t,i,r,n)=>{let[a,s,o,l,u]=i.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],d=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${d} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(depth, ${i[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(height, ${i[o]} - 1))`)};
      ${e.indicesSet("input_indices",l,`max(0, min(width, ${i[l]} - 1))`)};
      ${Tr(e,u,a,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${d} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${d} = originalIndices[${s}];
      var height:${d} = originalIndices[${o}];
      var width:${d} = originalIndices[${l}];
      ${r?`if (depth < 0 || depth > (${i[s]} - 1) || height < 0 || height > (${i[o]} - 1) || width < 0 || (width > ${i[l]} - 1)) {
      return ${n};
        }`:""};

    depth = max(0, min(depth, ${i[s]} - 1));
      height = max(0, min(height, ${i[o]} - 1));
      width = max(0, min(width, ${i[l]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${i.length>3?`u32(originalIndices[${u}])`:"0"};
      var batch: u32 =  ${i.length>3?`u32(originalIndices[${a}])`:"0"};

      var x111: ${d} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${d} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${d} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${d} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${d} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${d} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${d} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${d} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${d} = abs(depth - ${d}(depth1));
      var dx2: ${d} = abs(${d}(depth2) - depth);
      var dy1: ${d} = abs(height - ${d}(height1));
      var dy2: ${d} = abs(${d}(height2) - height);
      var dz1: ${d} = abs(width - ${d}(width1));
      var dz2: ${d} = abs(${d}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},zl=(e,t,i,r,n,a)=>{let s=e.dims,o=bl(a,t.axes,s.length),l=vl(s,r,n,t.axes),u=r.slice();r.length===0&&(u=s.map((m,w)=>m===0?1:l[w]/m),t.keepAspectRatioPolicy!=="stretch"&&(l=xl(s,u,t)));let d=N("output",e.dataType,l.length),p=E("input",e.dataType,s.length),c=S.size(l),f=s.length===l.length&&s.every((m,w)=>m===l[w]),h=t.coordinateTransformMode==="tf_crop_and_resize",g=t.extrapolationValue,y=p.type.value,_=m=>`
      ${f?"":`
      ${wl(t.coordinateTransformMode,y)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${Tl(p,s)};
              ${$l(t.nearestMode,i,y)};
              ${Sl(p,d,s,l,u.length,o.length,h)};
              `;case"linear":return`
              ${Il(d,s,l,u.length,o.length)};
              ${(()=>{if(s.length===2||s.length===4)return`${El(p,d,s,h,g)}`;if(s.length===3||s.length===5)return`${Cl(p,d,s,h,g)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(s.length===2||s.length===4)return`${kl(p,d,s,l,u,o,t.cubicCoeffA,h,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${m.registerUniform("output_size","u32").registerUniform("scales","f32",u.length).registerUniform("roi","f32",o.length).declareVariables(p,d)}
      ${m.mainStart()}
        ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${f?"output[global_idx] = input[global_idx];":`
        let output_indices = ${d.offsetToIndices("global_idx")};
        var input_indices: ${p.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${p.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${s.length===2||s.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${i}|${u.length>0?t.mode==="cubic"?u:u.length:""}|${n.length>0?n:""}|${o.length>0?o:""}|${f}|${t.mode==="nearest"?s.length:s}`,inputDependencies:["rank"]},getShaderSource:_,getRunData:()=>({outputs:[{dims:l,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:[{type:12,data:c},{type:1,data:u},{type:1,data:o},...q(s,l)]})}},Ol=e=>{let t=e.customDataBuffer;return new Uint32Array(t,t.byteOffset,1)[0]},ac=(e,t)=>{let i=[],r=[],n=[],a=Ol(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");yl(e.inputs,t,a,i,r,n),e.compute(zl(e.inputs[0],t,a,i,r,n),{inputs:[0]})},sc=e=>{let t=e.antialias,i=e.axes,r=e.coordinateTransformMode,n=e.cubicCoeffA,a=e.excludeOutside!==0,s=e.extrapolationValue,o=e.keepAspectRatioPolicy,l=e.mode,u=e.nearestMode===""?"simple":e.nearestMode;return Y({antialias:t,axes:i,coordinateTransformMode:r,cubicCoeffA:n,excludeOutside:a,extrapolationValue:s,keepAspectRatioPolicy:o,mode:l,nearestMode:u})}}),Al,Rl,oc,Rf=z(()=>{"use strict";W(),H(),j(),Al=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],i=e[1],r=e[2];if(t.dataType!==i.dataType||t.dataType!==r.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(i.dims.length!==3&&i.dims.length!==2)throw new Error("Skip must be 2D or 3D");let n=t.dims[t.dims.length-1],a=t.dims[t.dims.length-2];if(i.dims[i.dims.length-1]!==n)throw new Error("Skip must have the same hidden size as input");if(i.dims[i.dims.length-2]!==a)throw new Error("Skip must have the same sequence length as input");if(r.dims.length!==1)throw new Error("Gamma must be 1D");if(r.dims[r.dims.length-1]!==n)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let s=e[3];if(s.dims.length!==1)throw new Error("Beta must be 1D");if(s.dims[s.dims.length-1]!==n)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let s=e[4];if(s.dims.length!==1)throw new Error("Bias must be 1D");if(s.dims[s.dims.length-1]!==n)throw new Error("Bias must have the same hidden size as input")}},Rl=(e,t,i,r)=>{let n=t.simplified,a=e[0].dims,s=S.size(a),o=a,l=s,u=a.slice(-1)[0],d=r?a.slice(0,-1).concat(1):[],p=!n&&e.length>3,c=e.length>4,f=r&&i>1,h=r&&i>2,g=i>3,y=64,_=se(u),m=[{type:12,data:l},{type:12,data:_},{type:12,data:u},{type:1,data:t.epsilon}],w=b=>{let v=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],x=[E("x",e[0].dataType,e[0].dims,_),E("skip",e[1].dataType,e[1].dims,_),E("gamma",e[2].dataType,e[2].dims,_)];p&&x.push(E("beta",e[3].dataType,e[3].dims,_)),c&&x.push(E("bias",e[4].dataType,e[4].dims,_)),x.push(N("output",e[0].dataType,o,_)),f&&x.push(N("mean_output",1,d)),h&&x.push(N("inv_std_output",1,d)),g&&x.push(N("input_skip_bias_sum",e[0].dataType,o,_));let I=ue(e[0].dataType),T=ue(1,_);return`

      ${b.registerUniforms(v).declareVariables(...x)}
      var<workgroup> sum_shared : array<${T}, ${y}>;
      var<workgroup> sum_squared_shared : array<${T}, ${y}>;

      ${b.mainStart([y,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${y};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${y};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${y-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${c?"bias[offset1d + i]":I+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${g?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${ut(I,_,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${y};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${qe("sum",_)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${qe("square_sum",_)} / f32(uniforms.hidden_size) ${n?"":"- mean * mean"} + uniforms.epsilon);
        ${f?"mean_output[global_idx] = mean;":""}
        ${h?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${n?"":`- ${I}(mean)`}) *
            ${I}(inv_std_dev) * gamma[offset1d + i]
            ${p?"+ beta[offset1d + i]":""};
        }
      }`},$=[{dims:o,dataType:e[0].dataType}];return i>1&&$.push({dims:d,dataType:1}),i>2&&$.push({dims:d,dataType:1}),i>3&&$.push({dims:a,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${_};${f};${h};${g}`,inputDependencies:e.map((b,v)=>"type")},getShaderSource:w,getRunData:()=>({outputs:$,dispatchGroup:{x:Math.ceil(l/u)},programUniforms:m})}},oc=(e,t)=>{Al(e.inputs);let i=[0];e.outputCount>1&&i.push(-3),e.outputCount>2&&i.push(-3),e.outputCount>3&&i.push(3),e.compute(Rl(e.inputs,t,e.outputCount,!1),{outputs:i})}}),Ml,Ct,Bl,Er,Dl,Pl,lc,uc,Mf=z(()=>{"use strict";W(),H(),oe(),j(),Ml=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((i,r)=>{if(e[r+1].dataType!==6&&e[r+1].dataType!==7)throw new Error(`Input ${r} must be an array of int32 or int64`)})},Ct=(e,t)=>{let i=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(r=>i.push(Number(r)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(r=>i.push(Number(r)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return i},Bl=(e,t)=>{if(e.length>1){let i=Ct(e,1),r=Ct(e,2),n=Ct(e,3);return n.length===0&&(n=[...Array(e[0].dims.length).keys()]),Y({starts:i,ends:r,axes:n})}else return t},Er=(e,t,i,r,n)=>{let a=e;return e<0&&(a+=i[r[t]]),n[t]<0?Math.max(0,Math.min(a,i[r[t]]-1)):Math.max(0,Math.min(a,i[r[t]]))},Dl=(e,t,i)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${i.length-1}; i >= 0; i--) {
            let input_shape_i = ${V("uniforms.input_shape","i",i.length)};
            let steps_i = ${V("uniforms.steps","i",i.length)};
            let signs_i = ${V("uniforms.signs","i",i.length)};
            let starts_i = ${V("uniforms.starts","i",i.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,Pl=(e,t)=>{let i=e[0].dims,r=S.size(i),n=t.axes.length>0?S.normalizeAxes(t.axes,i.length):[...Array(i.length).keys()],a=Ct(e,4);a.forEach(_=>_!==0||(()=>{throw new Error("step cannot be 0")})),a.length===0&&(a=Array(n.length).fill(1));let s=t.starts.map((_,m)=>Er(_,m,i,n,a)),o=t.ends.map((_,m)=>Er(_,m,i,n,a));if(n.length!==s.length||n.length!==o.length)throw new Error("start, ends and axes should have the same number of elements");if(n.length!==i.length)for(let _=0;_<i.length;++_)n.includes(_)||(s.splice(_,0,0),o.splice(_,0,i[_]),a.splice(_,0,1));let l=a.map(_=>Math.sign(_));a.forEach((_,m,w)=>{if(_<0){let $=(o[m]-s[m])/_,b=s[m],v=b+$*a[m];s[m]=v,o[m]=b,w[m]=-_}});let u=i.slice(0);n.forEach((_,m)=>{u[_]=Math.ceil((o[_]-s[_])/a[_])});let d={dims:u,dataType:e[0].dataType},p=N("output",e[0].dataType,u.length),c=E("input",e[0].dataType,e[0].dims.length),f=S.size(u),h=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:s.length},{name:"signs",type:"i32",length:l.length},{name:"steps",type:"u32",length:a.length}],g=[{type:12,data:f},{type:12,data:s},{type:6,data:l},{type:12,data:a},...q(e[0].dims,u)],y=_=>`
      ${_.registerUniforms(h).declareVariables(c,p)}
        ${Dl(c,p,i)}
        ${_.mainStart()}
          ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${p.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${p.setByOffset("global_idx",c.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${l.length}_${s.length}_${a.length}`,inputDependencies:["rank"]},getShaderSource:y,getRunData:()=>({outputs:[d],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:g})}},lc=(e,t)=>{Ml(e.inputs,t);let i=Bl(e.inputs,t);e.compute(Pl(e.inputs,i),{inputs:[0]})},uc=e=>{let t=e.starts,i=e.ends,r=e.axes;return Y({starts:t,ends:i,axes:r})}}),Nl,Ul,dc,pc,Bf=z(()=>{"use strict";W(),H(),oe(),We(),j(),Nl=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},Ul=(e,t)=>{let i=e.inputs[0],r=i.dims,n=S.size(r),a=r.length,s=S.normalizeAxis(t.axis,a),o=s<r.length-1,l,u=[];o?(u=Array.from({length:a},(x,I)=>I),u[s]=a-1,u[a-1]=s,l=e.compute(we(i,u),{inputs:[i],outputs:[-1]})[0]):l=i;let d=l.dims,p=d[a-1],c=n/p,f=se(p),h=p/f,g=64;c===1&&(g=256);let y=(x,I)=>I===4?`max(max(${x}.x, ${x}.y), max(${x}.z, ${x}.w))`:I===2?`max(${x}.x, ${x}.y)`:I===3?`max(max(${x}.x, ${x}.y), ${x}.z)`:x,_=E("x",l.dataType,l.dims,f),m=N("result",l.dataType,l.dims,f),w=_.type.value,$=ue(l.dataType)==="f32"?`var threadMax = ${w}(-3.402823e+38f);`:`var threadMax = ${w}(-65504.0h);`,b=x=>`
      var<workgroup> rowMaxShared : ${w};
      var<workgroup> rowSumShared : ${w};
      var<workgroup> threadShared : array<${w}, ${g}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${w} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${w}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${x.registerUniform("packedCols","i32").declareVariables(_,m)}
      ${x.mainStart(g)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${g};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${$}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${w}(${y("threadShared[0]",f)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${w}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${w}(${qe("threadShared[0]",f)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${w}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,v=e.compute({name:"Softmax",shaderCache:{hint:`${f};${g}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:d,dataType:l.dataType}],dispatchGroup:{x:c},programUniforms:[{type:6,data:h}]}),getShaderSource:b},{inputs:[l],outputs:[o?-1:0]})[0];o&&e.compute(we(v,u),{inputs:[v]})},dc=(e,t)=>{Nl(e.inputs),Ul(e,t)},pc=e=>Y({axis:e.axis})}),kr,Ll,Vl,ql,cc,Df=z(()=>{"use strict";W(),H(),j(),kr=e=>Array.from(e.getBigInt64Array(),Number),Ll=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(kr(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Vl=(e,t)=>{let i=[];for(let r=0;r<e.length;++r)i.push(e[r]*t[r]);return i},ql=(e,t)=>{let i=e[0].dims,r=t??kr(e[1]),n=Vl(i,r),a=S.size(n),s=e[0].dataType,o=E("input",s,i.length),l=N("output",s,n.length),u=d=>`
      const inputShape = ${o.indices(...i)};
      ${d.registerUniform("output_size","u32").declareVariables(o,l)}
      ${d.mainStart()}
      ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${l.offsetToIndices("global_idx")};
      var input_indices: ${o.type.indices};
      for (var i = 0; i < ${i.length}; i++) {
        let input_dim_i = ${o.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${l.indicesGet("output_indices","i")}  % input_dim_i;

        ${o.indicesSet("input_indices","i","input_dim_value")}
      }
      ${l.setByOffset("global_idx",o.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${r}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},...q(e[0].dims,n)]}),getShaderSource:u}},cc=e=>{Ll(e.inputs),e.compute(ql(e.inputs),{inputs:[0]})}}),Wl,Gl,hc,Pf=z(()=>{"use strict";W(),H(),j(),Wl=(e,t,i,r,n)=>{let a=N("output_data",n,i.length,4),s=E("a_data",t[1].dataType,t[1].dims.length,4),o=E("b_data",t[2].dataType,t[2].dims.length,4),l=E("c_data",t[0].dataType,t[0].dims.length,4),u,d=(p,c,f)=>`select(${c}, ${p}, ${f})`;if(!r)u=a.setByOffset("global_idx",d(s.getByOffset("global_idx"),o.getByOffset("global_idx"),l.getByOffset("global_idx")));else{let p=(c,f,h="")=>{let g=`a_data[index_a${f}][component_a${f}]`,y=`b_data[index_b${f}][component_b${f}]`,_=`bool(c_data[index_c${f}] & (0xffu << (component_c${f} * 8)))`;return`
            let output_indices${f} = ${a.offsetToIndices(`global_idx * 4u + ${f}u`)};
            let offset_a${f} = ${s.broadcastedIndicesToOffset(`output_indices${f}`,a)};
            let offset_b${f} = ${o.broadcastedIndicesToOffset(`output_indices${f}`,a)};
            let offset_c${f} = ${l.broadcastedIndicesToOffset(`output_indices${f}`,a)};
            let index_a${f} = offset_a${f} / 4u;
            let index_b${f} = offset_b${f} / 4u;
            let index_c${f} = offset_c${f} / 4u;
            let component_a${f} = offset_a${f} % 4u;
            let component_b${f} = offset_b${f} % 4u;
            let component_c${f} = offset_c${f} % 4u;
            ${c}[${f}] = ${h}(${d(g,y,_)});
          `};n===9?u=`
            var data = vec4<u32>(0);
            ${p("data",0,"u32")}
            ${p("data",1,"u32")}
            ${p("data",2,"u32")}
            ${p("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:u=`
            ${p("output_data[global_idx]",0)}
            ${p("output_data[global_idx]",1)}
            ${p("output_data[global_idx]",2)}
            ${p("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(l,s,o,a)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${u}
      }`},Gl=e=>{let t=e[1].dims,i=e[2].dims,r=e[0].dims,n=e[1].dataType,a=!(S.areEqual(t,i)&&S.areEqual(i,r)),s=t,o=S.size(t);if(a){let u=dt.calcShape(dt.calcShape(t,i,!1),r,!1);if(!u)throw new Error("Can't perform where op on the given tensors");s=u,o=S.size(s)}let l=Math.ceil(o/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:u=>Wl(u,e,s,a,n),getRunData:()=>({outputs:[{dims:s,dataType:n}],dispatchGroup:{x:Math.ceil(o/64/4)},programUniforms:[{type:12,data:l},...q(r,t,i,s)]})}},hc=e=>{e.compute(Gl(e.inputs))}}),fc,Nf=z(()=>{"use strict";Qh(),pn(),Yh(),Jh(),ef(),tf(),rf(),lf(),df(),pf(),cf(),hf(),ff(),mf(),gf(),_f(),yf(),wf(),$f(),bf(),vf(),xf(),If(),Sf(),Tf(),Rp(),Ef(),kf(),Cf(),zf(),Of(),dn(),Af(),Np(),Rf(),Mf(),Bf(),Dp(),Df(),We(),cn(),Pf(),fc=new Map([["Abs",[od]],["Acos",[ld]],["Acosh",[ud]],["Add",[Wd]],["ArgMax",[rd,Nr]],["ArgMin",[id,Nr]],["Asin",[dd]],["Asinh",[pd]],["Atan",[cd]],["Atanh",[hd]],["Attention",[nd]],["AveragePool",[jp,Hp]],["BatchNormalization",[ad]],["BiasAdd",[sd]],["BiasSplitGelu",[qd]],["Cast",[md,fd]],["Ceil",[_d]],["Clip",[gd]],["Concat",[Jd,ep]],["Conv",[Gr,Wr]],["ConvTranspose",[dp,up]],["Cos",[yd]],["Cosh",[wd]],["CumSum",[pp,cp]],["DepthToSpace",[hp,fp]],["DequantizeLinear",[ec,tc]],["Div",[Gd]],["Einsum",[mp,gp]],["Elu",[$d,Mt]],["Equal",[Fd]],["Erf",[bd]],["Exp",[vd]],["Expand",[_p]],["FastGelu",[yp]],["Floor",[xd]],["FusedConv",[Gr,Wr]],["Gather",[$p,wp]],["GatherElements",[Tp,Sp]],["GatherBlockQuantized",[xp,Ip]],["GatherND",[bp,vp]],["Gelu",[Id]],["Gemm",[kp,Ep]],["GlobalAveragePool",[Xp,Kp]],["GlobalMaxPool",[Jp,Yp]],["Greater",[Xd]],["GreaterOrEqual",[Qd]],["GridSample",[Cp,zp]],["GroupQueryAttention",[Up]],["HardSigmoid",[Ad,Od]],["InstanceNormalization",[Lp]],["LayerNormalization",[Vp]],["LeakyRelu",[Sd,Mt]],["Less",[Zd]],["LessOrEqual",[Yd]],["Log",[Ld]],["MatMul",[qp]],["MatMulNBits",[Wp,Gp]],["MaxPool",[Zp,Qp]],["Mul",[Hd]],["MultiHeadAttention",[Ap,Op]],["Neg",[Ed]],["Not",[Td]],["Pad",[Fp]],["Pow",[jd]],["QuickGelu",[Vd,Mt]],["Range",[ic]],["Reciprocal",[kd]],["ReduceMin",[Qu]],["ReduceMean",[Hu]],["ReduceMax",[Zu]],["ReduceSum",[Ju]],["ReduceProd",[Yu]],["ReduceL1",[ju]],["ReduceL2",[Ku]],["ReduceLogSum",[td]],["ReduceLogSumExp",[Xu]],["ReduceSumSquare",[ed]],["Relu",[Cd]],["Resize",[ac,sc]],["RotaryEmbedding",[Pp]],["ScatterND",[nc,rc]],["Sigmoid",[zd]],["Sin",[Rd]],["Sinh",[Md]],["Slice",[lc,uc]],["SkipLayerNormalization",[oc]],["Split",[Mp,Bp]],["Sqrt",[Bd]],["Softmax",[dc,pc]],["Sub",[Kd]],["Tan",[Dd]],["Tanh",[Pd]],["ThresholdedRelu",[Ud,Mt]],["Tile",[cc]],["Transpose",[Mu,Bu]],["Where",[hc]]])}),mc,Uf=z(()=>{"use strict";ve(),Be(),j(),mc=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,i,r,n){ze(e.programInfo.name);let a=this.backend.device,s=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let o=[];for(let u of t)o.push({binding:o.length,resource:{buffer:u.buffer}});for(let u of i)o.push({binding:o.length,resource:{buffer:u.buffer}});n&&o.push({binding:o.length,resource:n});let l=a.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:o,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let u={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:l,dispatchGroup:r};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(u)}s.setPipeline(e.computePipeline),s.setBindGroup(0,l),s.dispatchWorkgroups(...r),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),be(e.programInfo.name)}dispose(){}build(e,t){ze(e.name);let i=this.backend.device,r=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(u=>{i.features.has(u.feature)&&r.push(`enable ${u.extension};`)});let n=Ru(t,this.backend.device.limits),a=e.getShaderSource(n),s=`${r.join(`
`)}
${n.additionalImplementations}
${a}`,o=i.createShaderModule({code:s,label:e.name});X("verbose",()=>`[WebGPU] ${e.name} shader code: ${s}`);let l=i.createComputePipeline({compute:{module:o,entryPoint:"main"},layout:"auto",label:e.name});return be(e.name),{programInfo:e,computePipeline:l,uniformVariablesInfo:n.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,i=typeof e=="number"?1:e.y||1,r=typeof e=="number"?1:e.z||1,n=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=n&&i<=n&&r<=n)return[t,i,r];let a=t*i*r,s=Math.ceil(Math.sqrt(a));if(s>n){if(s=Math.ceil(Math.cbrt(a)),s>n)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[s,s,s]}else return[s,s,1]}}}),gc={};Ut(gc,{WebGpuBackend:()=>_c});var Fl,Hl,jl,_c,Lf=z(()=>{"use strict";ve(),W(),Be(),ku(),Xh(),Nf(),Uf(),Fl=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let i=[];for(let r=0;r<e.length;++r){let n=e[r].dataType;switch(t[r]){case"none":{i.push("");break}case"type":{i.push(`${n}`);break}case"rank":{let a=e[r].dims.length;i.push(`${n};${a}`);break}case"dims":{let a=e[r].dims.join(",");i.push(`${n};${a}`);break}default:throw new Error(`unsupported input dependency: ${t[r]}`)}}return i.join("|")},Hl=(e,t,i)=>{let r=e.name;return e.shaderCache?.hint&&(r+="["+e.shaderCache.hint+"]"),r+=":"+i+`:${Fl(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,r},jl=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},_c=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let i=[],r={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:i},n=a=>t.features.has(a)&&i.push(a)&&!0;n("chromium-experimental-timestamp-query-inside-passes")||n("timestamp-query"),n("shader-f16"),n("subgroups"),this.device=await t.requestDevice(r),this.adapterInfo=new jl(t.info||await t.requestAdapterInfo()),this.gpuDataManager=Ou(this),this.programManager=new mc(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,sn(e.logLevel,!!e.debug),this.device.onuncapturederror=a=>{a.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${a.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!1}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose()}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;ze(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),i=this.pendingQueries.get(e);for(let r=0;r<t.length/2;r++){let n=i[r],a=n.kernelId,s=this.kernels.get(a),o=s.kernelType,l=s.kernelName,u=n.programName,d=n.inputTensorViews,p=n.outputTensorViews,c=t[r*2],f=t[r*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=c);let h=Number(c-this.queryTimeBase),g=Number(f-this.queryTimeBase);if(!Number.isSafeInteger(h)||!Number.isSafeInteger(g))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:d.map(y=>({dims:y.dims,dataType:Me(y.dataType)})),outputsMetadata:p.map(y=>({dims:y.dims,dataType:Me(y.dataType)})),kernelId:a,kernelType:o,kernelName:l,programName:u,startTime:h,endTime:g});else{let y="";d.forEach((m,w)=>{y+=`input[${w}]: [${m.dims}] | ${Me(m.dataType)}, `});let _="";p.forEach((m,w)=>{_+=`output[${w}]: [${m.dims}] | ${Me(m.dataType)}, `}),console.log(`[profiling] kernel "${a}|${o}|${l}|${u}" ${y}${_}start time: ${h} ns, execution time: ${g-h} ns`)}Pt("GPU",`${u}::${c}::${f}`)}e.unmap(),this.pendingQueries.delete(e)}),be()}run(e,t,i,r,n,a){ze(e.name);let s=[];for(let m=0;m<t.length;++m){let w=t[m].data;if(w===0)continue;let $=this.gpuDataManager.get(w);if(!$)throw new Error(`no GPU data for input: ${w}`);s.push($)}let{outputs:o,dispatchGroup:l,programUniforms:u}=e.getRunData(t),d=i.length===0?o.map((m,w)=>w):i;if(d.length!==o.length)throw new Error(`Output size ${d.length} must be equal to ${o.length}.`);let p=[],c=[];for(let m=0;m<o.length;++m){if(!Number.isInteger(d[m])||d[m]<-3||d[m]>=a)throw new Error(`Invalid output index: ${d[m]}`);if(d[m]===-3)continue;let w=d[m]===-1,$=d[m]===-2,b=w||$?n(o[m].dataType,o[m].dims):r(d[m],o[m].dataType,o[m].dims);if(p.push(b),b.data===0)continue;let v=this.gpuDataManager.get(b.data);if(!v)throw new Error(`no GPU data for output: ${b.data}`);if(w&&this.temporaryData.push(v),$){let x=this.kernelPersistentData.get(this.currentKernelId);x||(x=[],this.kernelPersistentData.set(this.currentKernelId,x)),x.push(v)}c.push(v)}if(s.length!==t.length||c.length!==p.length){if(c.length===0)return be(e.name),p;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let f;if(u){let m=0,w=[];u.forEach(x=>{let I=typeof x.data=="number"?[x.data]:x.data;if(I.length===0)return;let T=x.type===10?2:4,O,D;x.type===10?(D=I.length>4?16:I.length>2?8:I.length*T,O=I.length>4?16:T*I.length):(D=I.length<=2?I.length*T:16,O=16),m=Math.ceil(m/D)*D,w.push(m);let R=x.type===10?8:4;m+=I.length>4?Math.ceil(I.length/R)*O:I.length*T});let $=16;m=Math.ceil(m/$)*$;let b=new ArrayBuffer(m);u.forEach((x,I)=>{let T=w[I],O=typeof x.data=="number"?[x.data]:x.data;if(x.type===6)new Int32Array(b,T,O.length).set(O);else if(x.type===12)new Uint32Array(b,T,O.length).set(O);else if(x.type===10)new Uint16Array(b,T,O.length).set(O);else if(x.type===1)new Float32Array(b,T,O.length).set(O);else throw new Error(`Unsupported uniform type: ${Me(x.type)}`)});let v=this.gpuDataManager.create(m,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(v.buffer,0,b,0,m),this.gpuDataManager.release(v.id),f={offset:0,size:m,buffer:v.buffer}}let h=this.programManager.normalizeDispatchGroupSize(l),g=h[1]===1&&h[2]===1,y=Hl(e,t,g),_=this.programManager.getArtifact(y);if(_||(_=this.programManager.build(e,h),this.programManager.setArtifact(y,_),X("info",()=>`[artifact] key: ${y}, programName: ${e.name}`)),u&&_.uniformVariablesInfo){if(u.length!==_.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${_.uniformVariablesInfo.length}, got ${u.length} in program "${_.programInfo.name}".`);for(let m=0;m<u.length;m++){let w=u[m],$=w.type,b=typeof w.data=="number"?1:w.data.length,[v,x]=_.uniformVariablesInfo[m];if($!==v||b!==x)throw new Error(`Uniform variable ${m} mismatch: expect type ${v} with size ${x}, got type ${$} with size ${b} in program "${_.programInfo.name}".`)}}if(X("info",()=>`[ProgramManager] run "${e.name}" (key=${y}) with ${h[0]}x${h[1]}x${h[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let m={kernelId:this.currentKernelId,programName:_.programInfo.name,inputTensorViews:t,outputTensorViews:p};this.pendingKernels.push(m),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(m)}return this.programManager.run(_,s,c,h,f),be(e.name),p}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,i,r){let n=fc.get(e);if(!n)throw new Error(`kernel not implemented: ${e}`);let a={kernelType:e,kernelName:r,kernelEntry:n[0],attributes:[n[1],i]};this.kernels.set(t,a)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let i of t)this.gpuDataManager.release(i.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,i){let r=this.kernels.get(e);if(!r)throw new Error(`kernel not created: ${e}`);let n=r.kernelType,a=r.kernelName,s=r.kernelEntry,o=r.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${n}] ${a}" is not allowed to be called recursively`);this.currentKernelId=e,o[0]&&(o[1]=o[0](o[1]),o[0]=void 0),X("info",()=>`[WebGPU] Start to run kernel "[${n}] ${a}"...`);let l=this.env.debug;this.temporaryData=[];try{return l&&this.device.pushErrorScope("validation"),s(t,o[1]),0}catch(u){return i.push(Promise.resolve(`[WebGPU] Kernel "[${n}] ${a}" failed. ${u}`)),1}finally{l&&i.push(this.device.popErrorScope().then(u=>u?`GPU validation error for kernel "[${n}] ${a}": ${u.message}`:null));for(let u of this.temporaryData)this.gpuDataManager.release(u.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,i,r){let n=this.sessionExternalDataMapping.get(e);n||(n=new Map,this.sessionExternalDataMapping.set(e,n));let a=n.get(t),s=this.gpuDataManager.registerExternalBuffer(i,r,a);return n.set(t,[s,i]),s}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(i=>this.gpuDataManager.unregisterExternalBuffer(i[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,i){return async()=>{let r=await Br(this,e,t);return on(r.buffer,i)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){X("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){X("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){X("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),i=e.length;this.pendingKernels=[];for(let r=0;r<i;r++){let n=this.getComputePassEncoder(),a=e[r];this.writeTimestamp(this.pendingDispatchNumber*2),n.setPipeline(a.computePipeline),n.setBindGroup(0,a.bindGroup),n.dispatchWorkgroups(...a.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[r]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),yc={};Ut(yc,{init:()=>wc});var si,Kl,wc,Vf=z(()=>{"use strict";W(),Be(),H(),Kh(),si=class $c{constructor(t,i,r,n){this.module=t,this.dataType=i,this.data=r,this.dims=n}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=S.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=S.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=S.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=S.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(S.size(t)!==S.size(this.dims))throw new Error("Invalid new shape");return new $c(this.module,this.dataType,this.data,t)}},Kl=class{constructor(e,t,i){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo;let r=e.PTR_SIZE,n=i/e.PTR_SIZE,a=r===4?"i32":"i64";this.opKernelContext=Number(e.getValue(r*n++,a));let s=Number(e.getValue(r*n++,a));this.outputCount=Number(e.getValue(r*n++,a)),this.customDataOffset=Number(e.getValue(r*n++,"*")),this.customDataSize=Number(e.getValue(r*n++,a));let o=[];for(let l=0;l<s;l++){let u=Number(e.getValue(r*n++,a)),d=Number(e.getValue(r*n++,"*")),p=Number(e.getValue(r*n++,a)),c=[];for(let f=0;f<p;f++)c.push(Number(e.getValue(r*n++,a)));o.push(new si(e,u,d,c))}this.inputs=o}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let i=t?.inputs?.map(s=>typeof s=="number"?this.inputs[s]:s)??this.inputs,r=t?.outputs??[],n=(s,o,l)=>new si(this.module,o,this.output(s,l),l),a=(s,o)=>{let l=Je(s,o);if(!l)throw new Error(`Unsupported data type: ${s}`);let u=l>0?this.backend.gpuDataManager.create(l).id:0;return new si(this.module,s,u,o)};return this.backend.run(e,i,r,n,a,this.outputCount)}output(e,t){let i=this.module.stackSave();try{let r=this.module.PTR_SIZE,n=r===4?"i32":"i64",a=this.module.stackAlloc((1+t.length)*r);this.module.setValue(a,t.length,n);for(let s=0;s<t.length;s++)this.module.setValue(a+r*(s+1),t[s],n);return this.module._JsepOutput(this.opKernelContext,e,a)}catch(r){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${r}`)}finally{this.module.stackRestore(i)}}},wc=async(e,t,i,r)=>{let n=t.jsepInit;if(!n)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let a=(Lf(),yi(gc)).WebGpuBackend,s=new a;await s.initialize(i,r),n("webgpu",[s,o=>s.alloc(Number(o)),o=>s.free(o),(o,l,u,d=!1)=>{if(d)X("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(l)}, size=${Number(u)}`),s.memcpy(Number(o),Number(l));else{X("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(l)}, size=${Number(u)}`);let p=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(u));s.upload(Number(l),p)}},async(o,l,u)=>{X("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${l}, size=${u}`),await s.download(Number(o),()=>t.HEAPU8.subarray(Number(l)>>>0,Number(l+u)>>>0))},(o,l,u)=>s.createKernel(o,Number(l),u,t.UTF8ToString(t._JsepGetNodeName(Number(l)))),o=>s.releaseKernel(o),(o,l,u,d)=>{X("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${u}, kernel=${o}, contextDataOffset=${l}`);let p=new Kl(t,s,Number(l));return s.computeKernel(Number(o),p,d)},()=>s.captureBegin(),()=>s.captureEnd(),()=>s.replay()])}else{let a=new zu(i);n("webnn",[a,()=>a.reserveTensorId(),s=>a.releaseTensorId(s),async(s,o,l,u,d)=>a.ensureTensor(s,o,l,u,d),(s,o)=>{a.uploadTensor(s,o)},async(s,o)=>a.downloadTensor(s,o),(s,o)=>a.registerMLContext(s,o),!!i.trace])}}}),Xl,yn,wn,Ne,Zl,Cr,_i,$n,bn,zr,vn,xn,In,bc=z(()=>{"use strict";ve(),Fh(),Hh(),W(),nt(),tn(),Iu(),Xl=(e,t)=>{ie()._OrtInit(e,t)!==0&&ee("Can't initialize onnxruntime.")},yn=async e=>{Xl(e.wasm.numThreads,ci(e.logLevel))},wn=async(e,t)=>{ie().asyncInit?.();let i=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(i){if(typeof i.limits!="object"||typeof i.features!="object"||typeof i.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let r=e.webgpu.powerPreference;if(r!==void 0&&r!=="low-power"&&r!=="high-performance")throw new Error(`Invalid powerPreference setting: "${r}"`);let n=e.webgpu.forceFallbackAdapter;if(n!==void 0&&typeof n!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${n}"`);if(i=await navigator.gpu.requestAdapter({powerPreference:r,forceFallbackAdapter:n}),!i)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let r=(Vf(),yi(yc)).init;t==="webgpu"&&await r("webgpu",ie(),e,i),t==="webnn"&&await r("webnn",ie(),e)}},Ne=new Map,Zl=e=>{let t=ie(),i=t.stackSave();try{let r=t.PTR_SIZE,n=t.stackAlloc(2*r);t._OrtGetInputOutputCount(e,n,n+r)!==0&&ee("Can't get session input/output count.");let a=r===4?"i32":"i64";return[Number(t.getValue(n,a)),Number(t.getValue(n+r,a))]}finally{t.stackRestore(i)}},Cr=(e,t)=>{let i=ie(),r=i.stackSave(),n=0;try{let a=i.PTR_SIZE,s=i.stackAlloc(2*a);i._OrtGetInputOutputMetadata(e,t,s,s+a)!==0&&ee("Can't get session input/output metadata.");let o=Number(i.getValue(s,"*"));n=Number(i.getValue(s+a,"*"));let l=i.HEAP32[n/4];if(l===0)return[o,0];let u=i.HEAPU32[n/4+1],d=[];for(let p=0;p<u;p++){let c=Number(i.getValue(n+8+p*a,"*"));d.push(c!==0?i.UTF8ToString(c):Number(i.getValue(n+8+(p+u)*a,"*")))}return[o,l,d]}finally{i.stackRestore(r),n!==0&&i._OrtFree(n)}},_i=e=>{let t=ie(),i=t._malloc(e.byteLength);if(i===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,i),[i,e.byteLength]},$n=async(e,t)=>{let i,r,n=ie();Array.isArray(e)?[i,r]=e:e.buffer===n.HEAPU8.buffer?[i,r]=[e.byteOffset,e.byteLength]:[i,r]=_i(e);let a=0,s=0,o=0,l=[],u=[],d=[];try{if([s,l]=await xu(t),t?.externalData&&n.mountExternalData){let $=[];for(let b of t.externalData){let v=typeof b=="string"?b:b.path;$.push(an(typeof b=="string"?b:b.data).then(x=>{n.mountExternalData(v,x)}))}await Promise.all($)}for(let $ of t?.executionProviders??[])if((typeof $=="string"?$:$.name)==="webnn"){if(n.shouldTransferToMLTensor=!1,typeof $!="string"){let b=$,v=b?.context,x=b?.gpuDevice,I=b?.deviceType,T=b?.powerPreference;v?n.currentContext=v:x?n.currentContext=await n.webnnCreateMLContext(x):n.currentContext=await n.webnnCreateMLContext({deviceType:I,powerPreference:T})}else n.currentContext=await n.webnnCreateMLContext();break}a=await n._OrtCreateSession(i,r,s),n.webgpuOnCreateSession?.(a),a===0&&ee("Can't create a session."),n.jsepOnCreateSession?.(),n.currentContext&&(n.webnnRegisterMLContext(a,n.currentContext),n.currentContext=void 0,n.shouldTransferToMLTensor=!0);let[p,c]=Zl(a),f=!!t?.enableGraphCapture,h=[],g=[],y=[],_=[],m=[];for(let $=0;$<p;$++){let[b,v,x]=Cr(a,$);b===0&&ee("Can't get an input name."),u.push(b);let I=n.UTF8ToString(b);h.push(I),y.push(v===0?{name:I,isTensor:!1}:{name:I,isTensor:!0,type:Me(v),shape:x})}for(let $=0;$<c;$++){let[b,v,x]=Cr(a,$+p);b===0&&ee("Can't get an output name."),d.push(b);let I=n.UTF8ToString(b);g.push(I),_.push(v===0?{name:I,isTensor:!1}:{name:I,isTensor:!0,type:Me(v),shape:x});{if(f&&t?.preferredOutputLocation===void 0){m.push("gpu-buffer");continue}let T=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[I]??"cpu",O=n.webnnIsGraphOutput;if(T==="cpu"&&O&&O(a,I)){m.push("ml-tensor-cpu-output");continue}if(T!=="cpu"&&T!=="cpu-pinned"&&T!=="gpu-buffer"&&T!=="ml-tensor")throw new Error(`Not supported preferred output location: ${T}.`);if(f&&T!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${T}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);m.push(T)}}let w=null;return m.some($=>$==="gpu-buffer"||$==="ml-tensor"||$==="ml-tensor-cpu-output")&&(o=n._OrtCreateBinding(a),o===0&&ee("Can't create IO binding."),w={handle:o,outputPreferredLocations:m,outputPreferredLocationsEncoded:m.map($=>$==="ml-tensor-cpu-output"?"ml-tensor":$).map($=>Rr($))}),Ne.set(a,[a,u,d,w,f,!1]),[a,h,g,y,_]}catch(p){throw u.forEach(c=>n._OrtFree(c)),d.forEach(c=>n._OrtFree(c)),o!==0&&n._OrtReleaseBinding(o)!==0&&ee("Can't release IO binding."),a!==0&&n._OrtReleaseSession(a)!==0&&ee("Can't release session."),p}finally{n._free(i),s!==0&&n._OrtReleaseSessionOptions(s)!==0&&ee("Can't release session options."),l.forEach(p=>n._free(p)),n.unmountExternalData?.()}},bn=e=>{let t=ie(),i=Ne.get(e);if(!i)throw new Error(`cannot release session. invalid session id: ${e}`);let[r,n,a,s,o]=i;s&&(o&&t._OrtClearBoundOutputs(s.handle)!==0&&ee("Can't clear bound outputs."),t._OrtReleaseBinding(s.handle)!==0&&ee("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),n.forEach(l=>t._OrtFree(l)),a.forEach(l=>t._OrtFree(l)),t._OrtReleaseSession(r)!==0&&ee("Can't release session."),Ne.delete(e)},zr=async(e,t,i,r,n,a,s=!1)=>{if(!e){t.push(0);return}let o=ie(),l=o.PTR_SIZE,u=e[0],d=e[1],p=e[3],c=p,f,h;if(u==="string"&&(p==="gpu-buffer"||p==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(s&&p!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`);if(p==="gpu-buffer"){let _=e[2].gpuBuffer;h=Je(Ye(u),d);{let m=o.jsepRegisterBuffer;if(!m)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');f=m(r,a,_,h)}}else if(p==="ml-tensor"){let _=e[2].mlTensor;h=Je(Ye(u),d);let m=o.webnnRegisterMLTensor;if(!m)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');f=m(r,_,Ye(u),d)}else{let _=e[2];if(Array.isArray(_)){h=l*_.length,f=o._malloc(h),i.push(f);for(let m=0;m<_.length;m++){if(typeof _[m]!="string")throw new TypeError(`tensor data at index ${m} is not a string`);o.setValue(f+m*l,ke(_[m],i),"*")}}else{let m=o.webnnIsGraphInput,w=o.webnnIsGraphOutput;if(u!=="string"&&m&&w){let $=o.UTF8ToString(n);if(m(r,$)||w(r,$)){let b=Ye(u);h=Je(b,d),c="ml-tensor";let v=o.webnnCreateTemporaryTensor,x=o.webnnUploadTensor;if(!v||!x)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let I=await v(r,b,d);x(I,new Uint8Array(_.buffer,_.byteOffset,_.byteLength)),f=I}else h=_.byteLength,f=o._malloc(h),i.push(f),o.HEAPU8.set(new Uint8Array(_.buffer,_.byteOffset,h),f)}else h=_.byteLength,f=o._malloc(h),i.push(f),o.HEAPU8.set(new Uint8Array(_.buffer,_.byteOffset,h),f)}}let g=o.stackSave(),y=o.stackAlloc(4*d.length);try{d.forEach((m,w)=>o.setValue(y+w*l,m,l===4?"i32":"i64"));let _=o._OrtCreateTensor(Ye(u),f,h,y,d.length,Rr(c));_===0&&ee(`Can't create tensor for input/output. session=${r}, index=${a}.`),t.push(_)}finally{o.stackRestore(g)}},vn=async(e,t,i,r,n,a)=>{let s=ie(),o=s.PTR_SIZE,l=Ne.get(e);if(!l)throw new Error(`cannot run inference. invalid session id: ${e}`);let u=l[0],d=l[1],p=l[2],c=l[3],f=l[4],h=l[5],g=t.length,y=r.length,_=0,m=[],w=[],$=[],b=[],v=s.stackSave(),x=s.stackAlloc(g*o),I=s.stackAlloc(g*o),T=s.stackAlloc(y*o),O=s.stackAlloc(y*o);try{[_,m]=vu(a),Le("wasm prepareInputOutputTensor");for(let k=0;k<g;k++)await zr(i[k],w,b,e,d[t[k]],t[k],f);for(let k=0;k<y;k++)await zr(n[k],$,b,e,p[r[k]],g+r[k],f);Ve("wasm prepareInputOutputTensor");for(let k=0;k<g;k++)s.setValue(x+k*o,w[k],"*"),s.setValue(I+k*o,d[t[k]],"*");for(let k=0;k<y;k++)s.setValue(T+k*o,$[k],"*"),s.setValue(O+k*o,p[r[k]],"*");if(c&&!h){let{handle:k,outputPreferredLocations:B,outputPreferredLocationsEncoded:U}=c;if(d.length!==g)throw new Error(`input count from feeds (${g}) is expected to be always equal to model's input count (${d.length}).`);Le("wasm bindInputsOutputs");for(let P=0;P<g;P++){let K=t[P];await s._OrtBindInput(k,d[K],w[P])!==0&&ee(`Can't bind input[${P}] for session=${e}.`)}for(let P=0;P<y;P++){let K=r[P];n[P]?.[3]?s._OrtBindOutput(k,p[K],$[P],0)!==0&&ee(`Can't bind pre-allocated output[${P}] for session=${e}.`):s._OrtBindOutput(k,p[K],0,U[K])!==0&&ee(`Can't bind output[${P}] to ${B[P]} for session=${e}.`)}Ve("wasm bindInputsOutputs"),Ne.set(e,[u,d,p,c,f,!0])}s.jsepOnRunStart?.(u),s.webnnOnRunStart?.(u);let D;c?D=await s._OrtRunWithBinding(u,c.handle,y,T,_):D=await s._OrtRun(u,I,x,g,O,y,T,_),D!==0&&ee("failed to call OrtRun().");let R=[],A=[];Le("wasm ProcessOutputTensor");for(let k=0;k<y;k++){let B=Number(s.getValue(T+k*o,"*"));if(B===$[k]){R.push(n[k]);continue}let U=s.stackSave(),P=s.stackAlloc(4*o),K=!1,L,te=0;try{s._OrtGetTensorData(B,P,P+o,P+2*o,P+3*o)!==0&&ee(`Can't access output tensor data on index ${k}.`);let C=o===4?"i32":"i64",M=Number(s.getValue(P,C));te=s.getValue(P+o,"*");let F=s.getValue(P+o*2,"*"),Z=Number(s.getValue(P+o*3,C)),le=[];for(let re=0;re<Z;re++)le.push(Number(s.getValue(F+re*o,C)));s._OrtFree(F)!==0&&ee("Can't free memory for tensor dims.");let he=le.reduce((re,ne)=>re*ne,1);L=Me(M);let Oe=c?.outputPreferredLocations[r[k]];if(L==="string"){if(Oe==="gpu-buffer"||Oe==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let re=[];for(let ne=0;ne<he;ne++){let fe=s.getValue(te+ne*o,"*"),wt=s.getValue(te+(ne+1)*o,"*"),$t=ne===he-1?void 0:wt-fe;re.push(s.UTF8ToString(fe,$t))}R.push([L,le,re,"cpu"])}else if(Oe==="gpu-buffer"&&he>0){let re=s.jsepGetBuffer;if(!re)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let ne=re(te),fe=Je(M,he);if(fe===void 0||!rn(L))throw new Error(`Unsupported data type: ${L}`);K=!0,R.push([L,le,{gpuBuffer:ne,download:s.jsepCreateDownloader(ne,fe,L),dispose:()=>{s._OrtReleaseTensor(B)!==0&&ee("Can't release tensor.")}},"gpu-buffer"])}else if(Oe==="ml-tensor"&&he>0){let re=s.webnnEnsureTensor,ne=s.webnnIsGraphInputOutputTypeSupported;if(!re||!ne)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(Je(M,he)===void 0||!nn(L))throw new Error(`Unsupported data type: ${L}`);if(!ne(e,L,!1))throw new Error(`preferredLocation "ml-tensor" for ${L} output is not supported by current WebNN Context.`);let fe=await re(e,te,M,le,!1);K=!0,R.push([L,le,{mlTensor:fe,download:s.webnnCreateMLTensorDownloader(te,L),dispose:()=>{s.webnnReleaseTensorId(te),s._OrtReleaseTensor(B)}},"ml-tensor"])}else if(Oe==="ml-tensor-cpu-output"&&he>0){let re=s.webnnCreateMLTensorDownloader(te,L)(),ne=R.length;K=!0,A.push((async()=>{let fe=[ne,await re];return s.webnnReleaseTensorId(te),s._OrtReleaseTensor(B),fe})()),R.push([L,le,[],"cpu"])}else{let re=wi(L),ne=new re(he);new Uint8Array(ne.buffer,ne.byteOffset,ne.byteLength).set(s.HEAPU8.subarray(te,te+ne.byteLength)),R.push([L,le,ne,"cpu"])}}finally{s.stackRestore(U),L==="string"&&te&&s._free(te),K||s._OrtReleaseTensor(B)}}c&&!f&&(s._OrtClearBoundOutputs(c.handle)!==0&&ee("Can't clear bound outputs."),Ne.set(e,[u,d,p,c,f,!1]));for(let[k,B]of await Promise.all(A))R[k][2]=B;return Ve("wasm ProcessOutputTensor"),R}finally{s.webnnOnRunEnd?.(u),s.stackRestore(v),w.forEach(D=>s._OrtReleaseTensor(D)),$.forEach(D=>s._OrtReleaseTensor(D)),b.forEach(D=>s._free(D)),_!==0&&s._OrtReleaseRunOptions(_),m.forEach(D=>s._free(D))}},xn=e=>{let t=ie(),i=Ne.get(e);if(!i)throw new Error("invalid session id");let r=i[0],n=t._OrtEndProfiling(r);n===0&&ee("Can't get an profile file name."),t._OrtFree(n)},In=e=>{let t=[];for(let i of e){let r=i[2];!Array.isArray(r)&&"buffer"in r&&t.push(r.buffer)}return t}}),Ue,$e,lt,zt,Ot,oi,Or,li,Xe,Ze,Ql,vc,xc,Ic,Sc,Tc,Ec,kc,Cc=z(()=>{"use strict";ve(),bc(),nt(),Jr(),Ue=()=>!!J.wasm.proxy&&typeof document<"u",lt=!1,zt=!1,Ot=!1,li=new Map,Xe=(e,t)=>{let i=li.get(e);i?i.push(t):li.set(e,[t])},Ze=()=>{if(lt||!zt||Ot||!$e)throw new Error("worker not ready")},Ql=e=>{switch(e.data.type){case"init-wasm":lt=!1,e.data.err?(Ot=!0,Or[1](e.data.err)):(zt=!0,Or[0]()),oi&&(URL.revokeObjectURL(oi),oi=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=li.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},vc=async()=>{if(!zt){if(lt)throw new Error("multiple calls to 'initWasm()' detected.");if(Ot)throw new Error("previous call to 'initWasm()' failed.");if(lt=!0,Ue())return new Promise((e,t)=>{$e?.terminate(),$u().then(([i,r])=>{try{$e=r,$e.onerror=a=>t(a),$e.onmessage=Ql,Or=[e,t];let n={type:"init-wasm",in:J};if(!n.in.wasm.wasmPaths&&i){let a=Yr();a&&(n.in.wasm.wasmPaths=a)}$e.postMessage(n),oi=i}catch(n){t(n)}},t)});try{await en(J.wasm),await yn(J),zt=!0}catch(e){throw Ot=!0,e}finally{lt=!1}}},xc=async e=>{if(Ue())return Ze(),new Promise((t,i)=>{Xe("init-ep",[t,i]);let r={type:"init-ep",in:{epName:e,env:J}};$e.postMessage(r)});await wn(J,e)},Ic=async e=>Ue()?(Ze(),new Promise((t,i)=>{Xe("copy-from",[t,i]);let r={type:"copy-from",in:{buffer:e}};$e.postMessage(r,[e.buffer])})):_i(e),Sc=async(e,t)=>{if(Ue()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Ze(),new Promise((i,r)=>{Xe("create",[i,r]);let n={type:"create",in:{model:e,options:{...t}}},a=[];e instanceof Uint8Array&&a.push(e.buffer),$e.postMessage(n,a)})}else return $n(e,t)},Tc=async e=>{if(Ue())return Ze(),new Promise((t,i)=>{Xe("release",[t,i]);let r={type:"release",in:e};$e.postMessage(r)});bn(e)},Ec=async(e,t,i,r,n,a)=>{if(Ue()){if(i.some(s=>s[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(n.some(s=>s))throw new Error("pre-allocated output tensor is not supported for proxy.");return Ze(),new Promise((s,o)=>{Xe("run",[s,o]);let l=i,u={type:"run",in:{sessionId:e,inputIndices:t,inputs:l,outputIndices:r,options:a}};$e.postMessage(u,In(l))})}else return vn(e,t,i,r,n,a)},kc=async e=>{if(Ue())return Ze(),new Promise((t,i)=>{Xe("end-profiling",[t,i]);let r={type:"end-profiling",in:e};$e.postMessage(r)});xn(e)}}),Ar,Yl,zc,qf=z(()=>{"use strict";ve(),Cc(),W(),Qr(),Iu(),Ar=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},Yl=e=>{switch(e[3]){case"cpu":return new Ce(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!rn(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:i,download:r,dispose:n}=e[2];return Ce.fromGpuBuffer(i,{dataType:t,dims:e[1],download:r,dispose:n})}case"ml-tensor":{let t=e[0];if(!nn(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:i,download:r,dispose:n}=e[2];return Ce.fromMLTensor(i,{dataType:t,dims:e[1],download:r,dispose:n})}default:throw new Error(`invalid data location: ${e[3]}`)}},zc=class{async fetchModelAndCopyToWasmMemory(e){return Ic(await an(e))}async loadModel(e,t){ze();let i;typeof e=="string"?i=await this.fetchModelAndCopyToWasmMemory(e):i=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await Sc(i,t),be()}async dispose(){return Tc(this.sessionId)}async run(e,t,i){ze();let r=[],n=[];Object.entries(e).forEach(p=>{let c=p[0],f=p[1],h=this.inputNames.indexOf(c);if(h===-1)throw new Error(`invalid input '${c}'`);r.push(f),n.push(h)});let a=[],s=[];Object.entries(t).forEach(p=>{let c=p[0],f=p[1],h=this.outputNames.indexOf(c);if(h===-1)throw new Error(`invalid output '${c}'`);a.push(f),s.push(h)});let o=r.map((p,c)=>Ar(p,()=>`input "${this.inputNames[n[c]]}"`)),l=a.map((p,c)=>p?Ar(p,()=>`output "${this.outputNames[s[c]]}"`):null),u=await Ec(this.sessionId,n,o,s,l,i),d={};for(let p=0;p<u.length;p++)d[this.outputNames[s[p]]]=a[p]??Yl(u[p]);return be(),d}startProfiling(){}endProfiling(){kc(this.sessionId)}}}),Oc={};Ut(Oc,{OnnxruntimeWebAssemblyBackend:()=>jr,initializeFlags:()=>Hr,wasmBackend:()=>Ac});var Hr,jr,Ac,Wf=z(()=>{"use strict";ve(),Cc(),qf(),Hr=()=>{(typeof J.wasm.initTimeout!="number"||J.wasm.initTimeout<0)&&(J.wasm.initTimeout=0);let e=J.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),J.wasm.simd=!1),typeof J.wasm.proxy!="boolean"&&(J.wasm.proxy=!1),typeof J.wasm.trace!="boolean"&&(J.wasm.trace=!1),typeof J.wasm.numThreads!="number"||!Number.isInteger(J.wasm.numThreads)||J.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)J.wasm.numThreads=1;else{let t=typeof navigator>"u"?Ch("node:os").cpus().length:navigator.hardwareConcurrency;J.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},jr=class{async init(e){Hr(),await vc(),await xc(e)}async createInferenceSessionHandler(e,t){let i=new zc;return await i.loadModel(e,t),i}},Ac=new jr});ve();ve();ve();var Gf="1.23.2",Ff=_u;{let e=(Wf(),yi(Oc)).wasmBackend;et("webgpu",e,5),et("webnn",e,5),et("cpu",e,10),et("wasm",e,10)}Object.defineProperty(J.versions,"web",{value:Gf,enumerable:!0});var Ge={verbose:!1,debug:!1,debugFolder:"out"},$i={mean:[.485,.456,.406],stdDeviation:[.229,.224,.225],maxSideLength:"auto",minimumAreaThreshold:20,paddingVertical:.4,paddingHorizontal:.6},Vt={imageHeight:48,strategy:"per-line",crossLineWidthFactor:1,minimumConfidence:.5,charactersDictionary:[],maxCropSourceSideLength:2e3,mainThreadYieldMs:0,recBatchSize:6,rotateVerticalCrops:!0,spaceRecovery:!1},Rc=10,Hf={executionProviders:["cpu"],graphOptimizationLevel:"all",enableCpuMemArena:!0,enableMemPattern:!0,executionMode:"sequential",interOpNumThreads:0,intraOpNumThreads:0},bi="opencv",Mc={engine:bi},Bc={enabled:!1},qt={model:{},detection:$i,recognition:Vt,debugging:Ge,session:Hf,processing:Mc,unwarping:Bc};function vi(e,...t){if(!t.length)return e;let i=t.shift();if(Sn(i)){for(let r in i)if(Object.prototype.hasOwnProperty.call(i,r)){if(r==="__proto__"||r==="constructor"||r==="prototype")continue;let n=i[r],a=e[r];Sn(n)?((!a||!Sn(a))&&(e[r]={}),vi(e[r],n)):n!==void 0&&(e[r]=n)}}return vi(e,...t)}var Dc=6e4;function jf(e,t){if(!e)return null;let i=e.trim();if(i==="")return null;let r=Number(i);if(Number.isFinite(r))return r<=0?0:Math.min(r*1e3,Dc);let n=Date.parse(i);return Number.isNaN(n)?null:Math.min(Math.max(n-t,0),Dc)}function Kf(e){let t=500*2**e;return t+Math.random()*t}async function Tn(e,t={}){let{timeoutMs:i=3e5,retries:r=2,fallbackUrl:n=Xn(e)}=t,a;for(let o=0;o<=r;o++){let l=null;try{let u=await fetch(e,{signal:AbortSignal.timeout(i),referrerPolicy:"no-referrer"});if(!u.ok)throw l=jf(u.headers.get("retry-after"),Date.now()),new Error(`HTTP ${u.status} ${u.statusText}`);return await u.arrayBuffer()}catch(u){a=u,o<r&&await new Promise(d=>setTimeout(d,l??Kf(o)))}}let s=new Error(`Failed to fetch ${e} after ${r+1} attempt(s): ${String(a)}`);if(!n)throw s;console.warn(`[ppu-paddle-ocr] ${s.message}
  retrying on ${n}`);try{return await Tn(n,{timeoutMs:i,retries:r,fallbackUrl:null})}catch(o){throw new Error(`${s.message}; mirror also failed: ${String(o)}`,{cause:s})}}function Wt(e){return(typeof e=="string"?e:new TextDecoder("utf-8").decode(e)).split(/\r?\n/)}function Sn(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)&&!(e instanceof Date)&&!(e instanceof RegExp)&&!(e instanceof ArrayBuffer)&&!ArrayBuffer.isView(e)}function Pc(e,t){return e!=="auto"?e:Math.min(1920,Math.max(960,Math.round(t*.75/32)*32))}function ct(e,t,i){let r=e,n=t,a=1;return Math.max(n,r)>i&&(a=i/(n>r?n:r),r=Math.round(r*a),n=Math.round(n*a)),{width:r,height:n,ratio:a}}function Xf(e,t,i,r,n){let a=Math.round(e.height*r),s=Math.round(e.height*n),o=e.x-s,l=e.y-a;o=Math.max(0,o),l=Math.max(0,l);let u=Math.min(t,e.x+e.width+s),d=Math.min(i,e.y+e.height+a),p=u-o,c=d-l;return{x:o,y:l,width:p,height:c}}function Zf(e,t,i,r){let n=e.x/t,a=e.y/t,s=e.width/t,o=e.height/t,l=Math.max(0,Math.round(n)),u=Math.max(0,Math.round(a)),d=Math.min(i-l,Math.round(s)),p=Math.min(r-u,Math.round(o));return{x:l,y:u,width:d,height:p}}function Nc(e,t,i,r,n,a,s,o,l){let u=[];return e.iterate(d=>{try{let p=e.getRect(d);if(p.width*p.height<=s)return;let c=Xf(p,t,i,o,l),f=Zf(c,r,n,a);f.width>5&&f.height>5&&u.push(f)}finally{d.delete()}}),u}function Uc(e,t,i){let r=[];for(let n of e){let{bbox:a}=n,s={x:Math.max(0,a.x0),y:Math.max(0,a.y0),width:a.x1-a.x0,height:a.y1-a.y0};s.x+s.width>t&&(s.width=t-s.x),s.y+s.height>i&&(s.height=i-s.y),s.width>5&&s.height>5&&r.push(s)}return r}var Qf=3;function Lc(e,t,i,r,n){let o=e.getContext("2d").getImageData(0,0,t,i).data,l=i*t,u=new Float32Array(Qf*l),d=r[0]??.485,p=r[1]??.456,c=r[2]??.406,f=n[0]??.229,h=n[1]??.224,g=n[2]??.225,y=1/(255*f),_=1/(255*h),m=1/(255*g),w=d/f,$=p/h,b=c/g,v=l,x=l*2;for(let I=0,T=0;I<l;I++,T+=4){let O=o[T],D=o[T+1],R=o[T+2];u[I]=O*y-w,u[v+I]=D*_-$,u[x+I]=R*m-b}return u}function En(e,t,i,r){let n=r(t,i),a=n.getContext("2d"),s=a.createImageData(t,i),o=s.data,l=t*i;for(let u=0;u<l;u++){let d=e[u]||0,p=Math.round(d*255),c=u*4;o[c]=p,o[c+1]=p,o[c+2]=p,o[c+3]=255}return a.putImageData(s,0,0),n}var ht=class{options;debugging;session;platform;engine;lastDetectionCanvas=null;constructor(t,i,r={},n={},a="opencv"){this.platform=t,this.session=i,this.options={...$i,...r},this.debugging={...Ge,...n},a==="opencv"&&!this.platform.imageProcessor?this.engine="canvas-native":this.engine=a}log(t){this.debugging.verbose&&console.log(`[DetectionService] ${t}`)}async run(t){this.log("Starting text detection process");try{let i;this.platform.isCanvas(t)?i=t:this.engine==="opencv"&&this.platform.imageProcessor?i=await this.platform.imageProcessor.prepareCanvas(t):i=await this.platform.canvas.prepareCanvas(t);let r=await this.preprocessDetection(i),n=await this.runInference(r.tensor,r.width,r.height);if(!n)return console.error("Text detection failed (output tensor is null)"),[];let a=this.postprocessDetection(n,r);if(this.debugging.debug&&this.debugging.debugFolder&&this.lastDetectionCanvas)try{await this.debugDetectionCanvas(this.lastDetectionCanvas,r.width,r.height),await this.debugDetectedBoxes(i,a)}catch(s){this.log(`Debug dump failed: ${s instanceof Error?s.message:String(s)}`)}return this.log(`Detected ${a.length} text boxes in image`),a}catch(i){return console.error("Error during text detection:",i instanceof Error?i.message:String(i)),[]}}async preprocessDetection(t){let{width:i,height:r}=t,n=Pc(this.options.maxSideLength??"auto",Math.max(i,r)),{width:a,height:s,ratio:o}=ct(i,r,n),l=Math.ceil(a/32)*32,u=Math.ceil(s/32)*32,d=this.platform.createCanvas(l,u);d.getContext("2d").drawImage(t,0,0,i,r,0,0,a,s);let c=this.options.mean??[.485,.456,.406],f=this.options.stdDeviation??[.229,.224,.225],h=Lc(d,l,u,c,f);return this.log(`Detection preprocessed: original(${i}x${r}), model_input(${l}x${u}), resize_ratio: ${o.toFixed(4)}, engine: ${this.engine}`),{tensor:h,width:l,height:u,resizeRatio:o,originalWidth:i,originalHeight:r}}async runInference(t,i,r){let n;try{this.log("Running detection inference..."),n=new this.platform.ort.Tensor("float32",t,[1,3,r,i]);let a={x:n},o=(await this.session.run(a))[this.session.outputNames[0]||"sigmoid_0.tmp_0"];return this.log("Detection inference complete!"),o?o.data:(console.error(`Output tensor ${this.session.outputNames[0]} not found in detection results`),null)}catch(a){throw console.error("Error during model inference:",a instanceof Error?a.message:String(a)),a}finally{n?.dispose()}}postprocessDetection(t,i,r=this.options.minimumAreaThreshold??50,n=this.options.paddingVertical||.4,a=this.options.paddingHorizontal||.6){this.log("Post-processing detection results...");let{width:s,height:o,resizeRatio:l,originalWidth:u,originalHeight:d}=i;if(this.engine==="opencv"&&this.platform.imageProcessor)return this.lastDetectionCanvas=this.debugging.debug&&this.debugging.debugFolder?En(t,s,o,this.platform.createCanvas.bind(this.platform)):null,this.postprocessWithOpenCV(t,s,o,l,u,d,r,n,a);let p=En(t,s,o,this.platform.createCanvas.bind(this.platform));return this.lastDetectionCanvas=p,this.postprocessWithCanvasNative(p,l,u,d,r,n,a)}postprocessWithOpenCV(t,i,r,n,a,s,o,l,u){let d=this.platform.imageProcessor,p=new d.cv.Mat(r,i,d.cv.CV_8UC1),c=p.data,f=i*r;for(let g=0;g<f;g++){let y=t[g]||0;c[g]=Math.round(Math.min(Math.max(y,0),1)*255)}let h=new d.ImageProcessor(p);try{let g=new d.Contours(h.toMat(),{mode:d.cv.RETR_LIST,method:d.cv.CHAIN_APPROX_SIMPLE});try{let y=Nc(g,i,r,n,a,s,o,l,u);return this.log(`Found ${y.length} potential text boxes (opencv)`),y}finally{g.destroy()}}finally{h.destroy()}}postprocessWithCanvasNative(t,i,r,n,a,s,o){let u=this.platform.canvas.createProcessor(t).grayscale().threshold({thresh:0}).findRegions({foreground:"light",minArea:a,thresh:0,padding:{vertical:s,horizontal:o},scale:1/i}),d=Uc(u,r,n);return this.log(`Found ${d.length} potential text boxes (canvas-native)`),d}async debugDetectionCanvas(t,i,r){let n=this.debugging.debugFolder??"";await this.platform.saveDebugImage(t,"detection-debug",n),this.log(`Probability map visualized and saved to: ${n}`)}async debugDetectedBoxes(t,i){let r=this.platform.isCanvas(t)?t:await this.platform.canvas.prepareCanvas(t),n=this.platform.createCanvas(r.width,r.height),a=n.getContext("2d");a.drawImage(r,0,0);for(let o of i){let{x:l,y:u,width:d,height:p}=o;this.platform.canvas.getToolkit().drawLine({ctx:a,x:l,y:u,width:d,height:p})}let s=this.debugging.debugFolder??"";await this.platform.saveDebugImage(n,"boxes-debug",s),this.log(`Boxes visualized and saved to: ${s}`)}};function Vc(e){return e.reason instanceof Error?e.reason:new DOMException("The batch operation was aborted.","AbortError")}function Yf(e){if(Symbol.asyncIterator in e)return e[Symbol.asyncIterator]();let t=e[Symbol.iterator]();return{next:()=>Promise.resolve(t.next()),return:i=>Promise.resolve(t.return?.(i)??{done:!0,value:void 0})}}async function kn(e,t,i,r){let{settle:n,signal:a}=t,s=Math.max(1,Math.floor(t.concurrency));if(a?.aborted)throw Vc(a);let o=0,l=0,u=!1,d=!1,p,c=Array.isArray(e)?e:null,f=c?null:Yf(e),h=Promise.resolve(),g=async()=>{let m=h,w;h=new Promise($=>{w=$}),await m;try{return await f.next()}finally{w()}},y=()=>{u=!0};a?.addEventListener("abort",y,{once:!0});let _=async()=>{for(;!u;){let m,w;if(c){if(o>=c.length)return;w=o++,m=c[w]}else{let $=await g();if($.done||u)return;w=o++,m=$.value}try{let $=await i(m,w);if(u)return;r({index:w,status:"fulfilled",value:$})}catch($){if(n)r({index:w,status:"rejected",reason:$});else{u=!0,d=!0,p=$;return}}finally{l++,t.onProgress?.(l,t.total)}}};try{await Promise.all(Array.from({length:s},()=>_()))}finally{a?.removeEventListener("abort",y),await f?.return?.()}if(a?.aborted)throw Vc(a);if(d)throw p}function qc(){let e=[],t=null,i=!1,r=null,n=()=>{let a=t;t=null,a?.()};return{push(a){e.push(a),n()},close(){i=!0,n()},fail(a){r={error:a},i=!0,n()},async*drain(){for(;;){for(;e.length>0;)yield e.shift();if(r)throw r.error;if(i)return;await new Promise(a=>{t=a})}}}}var Jf=4;function Cn(e,t){return typeof e=="number"&&e>0?Math.floor(e):(t??[]).some(r=>{let n=(typeof r=="string"?r:r.name).toLowerCase();return n!=="cpu"&&n!=="wasm"})?1:Jf}async function Wc(e,t,i,r){let n=e.canvas.getToolkit(),a=[];for(let[s,o]of i.entries()){let l=n.crop({bbox:{x0:o.x,y0:o.y,x1:o.x+o.width,y1:o.y+o.height},canvas:t});if(r.saveCropsTo&&e.saveImage){let u=`crop_${String(s).padStart(3,"0")}.png`;await e.saveImage(l,[r.saveCropsTo,u].join(e.pathSeparator))}r.crop&&a.push(await em(l))}return a}async function em(e){let t=e;if(typeof t.toBuffer=="function"){let i=t.toBuffer("image/png");return i.buffer.slice(i.byteOffset,i.byteOffset+i.byteLength)}if(typeof t.convertToBlob=="function")return(await t.convertToBlob({type:"image/png"})).arrayBuffer();if(typeof t.toBlob=="function"){let i=t.toBlob.bind(t);return(await new Promise((n,a)=>i(s=>s?n(s):a(new Error("Canvas toBlob() returned null")),"image/png"))).arrayBuffer()}throw new Error("Canvas cannot be encoded to a PNG buffer on this platform")}async function Gc(e,t){let i=typeof t=="string"?await e.loadResource(t,t):t,r=Wt(new TextDecoder("utf-8").decode(i));if(r.length===0)throw new Error("Custom character dictionary is empty or could not be loaded.");return r}function Hc(e){if(e.length===0)return{text:"",results:[],confidence:0};let t=e.map(r=>r.text).join(" "),i=e.reduce((r,n)=>r+n.confidence,0)/e.length;return{text:t,results:e,confidence:i}}function jc(e){if(e.length===0)return{text:"",lines:[],confidence:0};let t=[],i=[],r=e[0];if(!r)return{text:"",lines:[],confidence:0};let n=r.box.y,a=r.box.height;for(let u of e){let{box:d}=u;Math.abs(d.y-n)<a/2?(i.push(u),a=(a*(i.length-1)+d.height)/i.length):(i.sort((p,c)=>p.box.x-c.box.x),t.push(i),i=[u],n=d.y,a=d.height)}i.length>0&&(i.sort((u,d)=>u.box.x-d.box.x),t.push(i));let s=t.map(u=>u.map(d=>d.text).join(" ")).join(`
`),o=t.reduce((u,d)=>u+d.reduce((p,c)=>p+c.confidence,0),0),l=t.reduce((u,d)=>u+d.length,0);return{text:s,lines:t,confidence:l>0?o/l:0}}function zn(e){if(e.length===0)return[];let t=[...e].sort((o,l)=>o.box.y-l.box.y||o.box.x-l.box.x),i=[],r=t[0];if(!r)return[];let n=[r],a=r.box.height,s=r.box.height;for(let o=1;o<t.length;o++){let l=t[o],u=t[o-1];if(!l||!u)continue;let d=Math.abs(l.box.y-u.box.y),p=s*.5;d<=p?(n.push(l),a+=l.box.height,s=a/n.length):(n.sort((c,f)=>c.box.x-f.box.x),i.push(n),n=[l],a=l.box.height,s=l.box.height)}return n.length>0&&(n.sort((o,l)=>o.box.x-l.box.x),i.push(n)),i}var tm=4,Fc=16384;function On(e,t,i,r){let n=Math.min(...t.map(m=>m.box.x)),a=Math.min(...t.map(m=>m.box.y)),s=Math.max(...t.map(m=>m.box.x+m.box.width)),o=Math.max(...t.map(m=>m.box.y+m.box.height)),l={x:n,y:a,width:s-n,height:o-a},u=o-a,d=Math.max(1,Math.round(u*.4)),p=t.map(({box:m})=>Math.max(1,Math.round(m.width*Math.min(u/m.height,tm)))),c=p.reduce((m,w)=>m+w,0)+d*(t.length-1);if(c>Fc){let m=Fc/c;p=p.map(w=>Math.max(1,Math.round(w*m))),d=Math.max(1,Math.floor(d*m))}let f=p.reduce((m,w)=>m+w,0)+d*(t.length-1),h=i(f,u),g=h.getContext("2d");g.fillStyle="white",g.fillRect(0,0,f,u);let y=0,_=[];for(let m=0;m<t.length;m++){let w=t[m],$=p[m];if(!w||$===void 0)continue;let{box:b}=w,v=r.getToolkit().crop({bbox:{x0:b.x,y0:b.y,x1:b.x+b.width,y1:b.y+b.height},canvas:e});g.drawImage(v,0,0,b.width,b.height,y,0,$,u);let x=m<t.length-1?d:0;_.push($+x),y+=$+x}return{mergedCanvas:h,mergedBox:l,cropWidths:_}}function An(e,t,i){let r=[...e];if(t.length!==r.length||i.length===0)return rm(e,i);let n=i.reduce((l,u)=>l+u,0),a=i.map(()=>""),s=0,o=(i[0]??0)/n;for(let l=0;l<r.length;l++){let u=t[l]??0;for(;u>=o&&s<i.length-1;)s++,o+=(i[s]??0)/n;a[s]+=r[l]??""}return a}var im=4;function rm(e,t){if(t.length===1)return[e];let i=t.reduce((o,l)=>o+l,0),r=[...e],n=r.length>0?i/r.length:0,a=[],s=0;for(let o=0;o<t.length;o++){if(o===t.length-1){a.push(r.slice(s).join(""));break}let l=Math.min(s+Math.round((t[o]??0)/n),r.length),u=l,d=!1;for(let p=0;p<=im&&!d;p++)for(let c of[l-p,l+p]){let f=r[c];if(c>s&&c<r.length&&f!==void 0&&/\s/.test(f)){u=c,d=!0;break}}a.push(r.slice(s,u).join("")),s=d?u+1:u}return a}function Kc(e,t,i,r){let n=[...e].sort((o,l)=>t(l)-t(o)),a=[],s=[];for(let o of n){let l=!1;for(let u=0;u<a.length;u++){let d=a[u],p=s[u];if(d===void 0||p===void 0)continue;let c=r*d.length;if(p+c+t(o)<=i){d.push(o),s[u]=p+t(o),l=!0;break}}l||(a.push([o]),s.push(t(o)))}return a}var Gt=class{cache=new Map;maxSize;constructor(t=10){this.maxSize=t}get(t){let i=this.cache.get(t);if(i!==void 0)return this.cache.delete(t),this.cache.set(t,i),i}set(t,i){if(this.cache.has(t))this.cache.delete(t);else if(this.cache.size>=this.maxSize){let r=this.cache.keys().next().value;r!==void 0&&this.cache.delete(r)}this.cache.set(t,i)}clear(){this.cache.clear()}static generateKey(t){let i=new Uint8Array(t);if(i.length===0)return"0_0";let r=Math.min(i.length,nm),n=i.length-1,a=0;for(let s=0;s<r;s++){let o=r===1?0:Math.round(s*n/(r-1));a=(a<<5)-a+(i[o]??0),a=a&a}return`${a}_${i.length}`}},nm=4096,Xc=new WeakMap,am=1;function Ft(e){if(!e)return"none";let t=Xc.get(e);return t===void 0&&(t=am++,Xc.set(e,t)),String(t)}var Rn=new Gt;function Mn(e){return!!(e?.noCache||e?.dictionary||e?.strategy!==void 0||e?.minimumConfidence!==void 0||e?.spaceRecovery!==void 0||e?.rotateVerticalCrops!==void 0||e?.recBatchSize!==void 0)}var sm="Invalid image string format. Must be an HTTP URL, an absolute path, ArrayBuffer, or Canvas";async function Zc(e,t){if(!t.startsWith("http")&&!t.startsWith("/"))throw new Error(sm);return e.loadResource(t,t)}async function Qc(e,t){if(typeof t=="string")return Zc(e,t);if(t instanceof ArrayBuffer)return t;if(typeof t.toBuffer=="function"){let o=t.toBuffer("image/png");return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}let i=t,a=i.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,i.width,i.height).data;return a.buffer.slice(a.byteOffset,a.byteOffset+a.byteLength)}async function Bn(e,t){return typeof t=="string"?e.canvas.prepareCanvas(await Zc(e,t)):t instanceof ArrayBuffer?e.canvas.prepareCanvas(t):t}var om=.2,Yc=.02;function eh(e,t){let[i,r,n,a]=t;if(t.length!==4||i!==1||r!==2||n===void 0||a===void 0||n<2||a<2)throw new Error(`Unwarping model returned shape [${t.join(", ")}], expected [1, 2, rows, columns]. The model must output the deformation grid, not a corrected image.`);let s=n*a,o=new Float32Array(s),l=new Float32Array(s);for(let u=0;u<s;u++)o[u]=(e[u]+1)/2,l[u]=(e[s+u]+1)/2;return{columns:a,rows:n,x:o,y:l}}function Dn(e,t,i){let{columns:r,rows:n,x:a,y:s}=e,o=t*(r-1),l=i*(n-1),u=Math.min(r-2,Math.max(0,Math.floor(o))),d=Math.min(n-2,Math.max(0,Math.floor(l))),p=o-u,c=l-d,f=d*r+u,h=f+r,g=y=>(y[f]*(1-p)+y[f+1]*p)*(1-c)+(y[h]*(1-p)+y[h+1]*p)*c;return{x:g(a),y:g(s)}}function Pn(e,t){let{columns:i,rows:r,x:n,y:a}=e,s=t.width-1,o=t.height-1,l=new Float64Array(r);for(let d=0;d<r;d++){let p=0;for(let c=1;c<i;c++){let f=d*i+c;p+=Math.hypot((n[f]-n[f-1])*s,(a[f]-a[f-1])*o)}l[d]=p}let u=new Float64Array(i);for(let d=0;d<i;d++){let p=0;for(let c=1;c<r;c++){let f=c*i+d;p+=Math.hypot((n[f]-n[f-i])*s,(a[f]-a[f-i])*o)}u[d]=p}return{width:Math.max(1,Math.round(Jc(l))+1),height:Math.max(1,Math.round(Jc(u))+1)}}function Nn(e){return lm(e)?"folded":um(e)>om?"out-of-frame":null}function Un(e,t){let{columns:i,rows:r,x:n,y:a}=e,s=t.width-1,o=t.height-1,l=0,u=0;for(let d=0;d<r;d++)for(let p=0;p<i;p++){let c=d*i+p;if(p>0){let f=Math.atan2((a[c]-a[c-1])*o,(n[c]-n[c-1])*s);l+=f*f,u++}if(d>0){let f=Math.atan2((n[c]-n[c-i])*s,(a[c]-a[c-i])*o);l+=f*f,u++}}return Math.sqrt(l/u)*180/Math.PI}function th(e,t){let i=t.x.length,r=new Float32Array(i),n=new Float32Array(i);for(let a=0;a<i;a++){let s=Dn(e,t.x[a],t.y[a]);r[a]=s.x,n[a]=s.y}return{columns:t.columns,rows:t.rows,x:r,y:n}}function lm(e){let{columns:t,rows:i,x:r,y:n}=e,a=(s,o,l)=>(r[o]-r[s])*(n[l]-n[s])-(n[o]-n[s])*(r[l]-r[s]);for(let s=0;s<i-1;s++)for(let o=0;o<t-1;o++){let l=s*t+o,u=l+1,d=l+t,p=d+1;if(a(l,u,d)<=0||a(p,d,u)<=0)return!0}return!1}function um(e){let{x:t,y:i}=e,r=-Yc,n=1+Yc,a=0;for(let s=0;s<t.length;s++)(t[s]<r||t[s]>n||i[s]<r||i[s]>n)&&a++;return a/t.length}function Jc(e){let t=Float64Array.from(e).sort(),i=t.length>>1;return t.length%2===1?t[i]:(t[i-1]+t[i])/2}var st=488,ot=712,dm=3;function Ln(e,t,i){let r=st*ot,n=new Float32Array(dm*r),a=st>1?(t-1)/(st-1):0,s=ot>1?(i-1)/(ot-1):0,o=t-1,l=i-1,u=r,d=r*2,p=1/255;for(let c=0,f=0;c<ot;c++){let h=c*s,g=Math.min(l,Math.floor(h)),y=Math.min(l,g+1),_=h-g,m=g*t*4,w=y*t*4;for(let $=0;$<st;$++,f++){let b=$*a,v=Math.min(o,Math.floor(b)),x=Math.min(o,v+1),I=b-v,T=(1-I)*(1-_)*p,O=I*(1-_)*p,D=(1-I)*_*p,R=I*_*p,A=m+v*4,k=m+x*4,B=w+v*4,U=w+x*4;n[f]=e[A+2]*T+e[k+2]*O+e[B+2]*D+e[U+2]*R,n[u+f]=e[A+1]*T+e[k+1]*O+e[B+1]*D+e[U+1]*R,n[d+f]=e[A]*T+e[k]*O+e[B]*D+e[U]*R}}return n}function ih(e,t,i){let r=t.width-1,n=t.height-1,a=[],s=[],o=[];for(let u=0;u<i.x.length;u++){let d=Math.round(i.x[u]*r),p=Math.round(i.y[u]*n);if(d<0||p<0||d>r||p>n)continue;let c=(p*t.width+d)*4;a.push(e[c]),s.push(e[c+1]),o.push(e[c+2])}if(a.length===0)return[255,255,255];let l=u=>u.sort((d,p)=>d-p)[u.length>>1];return[l(a),l(s),l(o)]}function Vn(e,t,i,r,n){let{columns:a,rows:s,x:o,y:l}=i,{width:u,height:d}=t,{width:p,height:c}=r,f=new Uint8ClampedArray(p*c*4),h=new Uint32Array(f.buffer);f[0]=n[0],f[1]=n[1],f[2]=n[2],f[3]=255;let g=h[0],y=u-1,_=d-1,m=u*4,w=new Float64Array(a),$=new Float64Array(a),b=new Int32Array(a),v=p>1?(a-1)/(p-1):0;for(let I=1;I<a;I++)b[I]=I===a-1||v===0?p:Math.min(p,Math.ceil(I/v-1e-9));let x=c>1?(s-1)/(c-1):0;for(let I=0;I<c;I++){let T=I*x,O=Math.min(s-2,Math.floor(T)),D=T-O,R=O*a,A=R+a;for(let B=0;B<a;B++)w[B]=(o[R+B]*(1-D)+o[A+B]*D)*y,$[B]=(l[R+B]*(1-D)+l[A+B]*D)*_;let k=I*p;for(let B=0;B<a-1;B++){let U=b[B],P=b[B+1];if(U>=P)continue;let K=(w[B+1]-w[B])*v,L=($[B+1]-$[B])*v,te=U*v-B,C=w[B]+(w[B+1]-w[B])*te,M=$[B]+($[B+1]-$[B])*te;for(let F=U;F<P;F++,C+=K,M+=L){if(C<0||M<0||C>y||M>_){h[k+F]=g;continue}let Z=C|0,le=M|0,he=C-Z,Oe=M-le,re=le*m+Z*4,ne=Z<y?re+4:re,fe=le<_?re+m:re,wt=Z<y?fe+4:fe,$t=(1-he)*(1-Oe),Ai=he*(1-Oe),Ri=(1-he)*Oe,Mi=he*Oe,Xt=(k+F)*4;f[Xt]=e[re]*$t+e[ne]*Ai+e[fe]*Ri+e[wt]*Mi,f[Xt+1]=e[re+1]*$t+e[ne+1]*Ai+e[fe+1]*Ri+e[wt+1]*Mi,f[Xt+2]=e[re+2]*$t+e[ne+2]*Ai+e[fe+2]*Ri+e[wt+2]*Mi,f[Xt+3]=255}}}return f}var Wn=class{grid;page;source;constructor(t,i,r){this.grid=t,this.page=i,this.source=r}pointToSource(t,i){let r=this.page.width>1?t/(this.page.width-1):0,n=this.page.height>1?i/(this.page.height-1):0,a=Dn(this.grid,r,n);return{x:a.x*(this.source.width-1),y:a.y*(this.source.height-1)}}itemsToSource(t){return t.map(i=>({...i,box:this.boxToSource(i.box)}))}boxToSource(t){let i=Number.POSITIVE_INFINITY,r=Number.POSITIVE_INFINITY,n=Number.NEGATIVE_INFINITY,a=Number.NEGATIVE_INFINITY;for(let[l,u]of hm){let d=this.pointToSource(t.x+t.width*l,t.y+t.height*u);d.x<i&&(i=d.x),d.x>n&&(n=d.x),d.y<r&&(r=d.y),d.y>a&&(a=d.y)}let s=Math.max(0,Math.floor(i+xi)),o=Math.max(0,Math.floor(r+xi));return{x:s,y:o,width:Math.max(0,Math.min(this.source.width,Math.ceil(n-xi))-s),height:Math.max(0,Math.min(this.source.height,Math.ceil(a-xi))-o)}}},Ii=class{platform;session;debugging;constructor(t,i,r={}){this.platform=t,this.session=i,this.debugging={...Ge,...r}}log(t){this.debugging.verbose&&console.log(`[UnwarpingService] ${t}`)}async run(t,i){let r={width:t.width,height:t.height},n=this.buildWorkCanvas(t,i),a={width:n.width,height:n.height},s=n.getContext("2d").getImageData(0,0,n.width,n.height).data,o=await this.predictGrid(Ln(s,a.width,a.height)),l=Nn(o);if(l)return this.skipped(t,l);let u=Un(o,a);if(u<pm)return this.skipped(t,"flat");let d=ih(s,a,o),p=Vn(s,a,o,qn,d),c=await this.predictGrid(Ln(p,qn.width,qn.height)),f=Un(c,Pn(o,a));if(this.log(`Distortion ${u.toFixed(2)} deg, ${f.toFixed(2)} deg after one step`),f>cm*u)return this.skipped(t,"no-gain");let h=th(o,c),g=Nn(h)===null?h:o,y=Pn(g,a),_=Vn(s,a,g,y,d),m=this.platform.createCanvas(y.width,y.height),w=m.getContext("2d"),$=w.createImageData(y.width,y.height);if($.data.set(_),w.putImageData($,0,0),this.log(`Unwarped ${r.width}x${r.height} photo to ${y.width}x${y.height} page`),this.debugging.debug&&this.debugging.debugFolder)try{await this.platform.saveDebugImage(m,"unwarped-debug",this.debugging.debugFolder)}catch(b){this.log(`Debug dump failed: ${b instanceof Error?b.message:String(b)}`)}return{status:"unwarped",canvas:m,mapping:new Wn(g,y,r)}}skipped(t,i){return this.log(`Skipped: ${i}`),{status:"skipped",reason:i,canvas:t}}buildWorkCanvas(t,i){if(i===void 0)return t;let{width:r,height:n,ratio:a}=ct(t.width,t.height,i);if(a===1)return t;let s=this.platform.createCanvas(r,n);return s.getContext("2d").drawImage(t,0,0,t.width,t.height,0,0,r,n),s}async predictGrid(t){let i=this.session.inputNames[0],r=this.session.outputNames[0];if(i===void 0||r===void 0)throw new Error("Unwarping model declares no input or no output.");let n=new this.platform.ort.Tensor("float32",t,[1,3,ot,st]);try{let s=(await this.session.run({[i]:n}))[r];if(!s||!(s.data instanceof Float32Array))throw new Error(`Unwarping model output "${r}" is missing or not float32.`);let o=eh(s.data,s.dims);return s.dispose(),o}finally{n.dispose()}}},pm=1,cm=.95,xi=.001,qn={width:st,height:ot},hm=[[0,0],[.5,0],[1,0],[1,.5],[1,1],[.5,1],[0,1],[0,.5]];var Si=class{options=qt;detectionSession=null;recognitionSession=null;detector=null;recognitor=null;unwarpingSession=null;unwarper=null;platform;constructor(t,i){this.platform=t,this.options=vi({},qt,i),this.options.session=this.options.session||qt.session}log(t){this.options.debugging?.verbose&&console.log(`[PaddleOcrService:Base] ${t}`)}isInitialized(){return this.detectionSession!==null&&this.recognitionSession!==null&&(!this.options.unwarping?.enabled||this.unwarpingSession!==null)}async destroy(){await this.detectionSession?.release(),await this.recognitionSession?.release(),await this.unwarpingSession?.release(),this.detectionSession=null,this.recognitionSession=null,this.unwarpingSession=null,this.detector=null,this.recognitor=null,this.unwarper=null}async initializeUnwarping(t,i){if(!this.options.unwarping?.enabled)return;let r=await t(this.options.model?.unwarping,Bi);this.unwarpingSession=await i(new Uint8Array(r)),this.unwarper=new Ii(this.platform,this.unwarpingSession,this.options.debugging),this.log(`Unwarping ONNX model loaded successfully
	input: ${this.unwarpingSession.inputNames}
	output: ${this.unwarpingSession.outputNames}`)}async unwarp(t){return this.requireUnwarper().run(await Bn(this.platform,t))}requireUnwarper(){if(!this.unwarper)throw new Error("Unwarping is not available on this service. Construct it with `unwarping: { enabled: true }` and call initialize().");return this.unwarper}async runUnwarping(t,i){return this.wantsUnwarping(i)?this.requireUnwarper().run(t,this.options.recognition?.maxCropSourceSideLength):null}wantsUnwarping(t){return t??this.options.unwarping?.enabled??!1}cacheKeyFor(t,i){return[Gt.generateKey(t),Ft(this.detectionSession),Ft(this.recognitionSession),Ft(this.options.recognition?.charactersDictionary),i?Ft(this.unwarpingSession):"plain"].join("|")}async recognize(t,i){(!this.detector||!this.recognitor)&&await this.initSessions();try{let r=await Qc(this.platform,t),n=this.cacheKeyFor(r,this.wantsUnwarping(i?.unwarp));if(!Mn(i)){let _=Rn.get(n);if(_)return this.log("Using cached OCR result"),i?.flatten?{text:_.text,results:_.lines.flat(),confidence:_.confidence}:_}let a=typeof t=="string"||t instanceof ArrayBuffer?await this.platform.canvas.prepareCanvas(r):t,s=await this.runUnwarping(a,i?.unwarp),o=s?s.canvas:a,l=await this.detector.run(o);if(l.length===0)return i?.flatten?{text:"",results:[],confidence:0}:{text:"",lines:[],confidence:0};let u=i?.dictionary?await Gc(this.platform,i.dictionary):this.options.recognition?.charactersDictionary,d=i?.strategy??this.options.recognition?.strategy??"per-line",p=await this.recognitor.run(o,l,u,d,i),c=s?.status==="unwarped"?s.mapping:null,f=jc(p),h=_=>c?c.itemsToSource(_):_,g={...f,lines:f.lines.map(h)};if(Mn(i)||Rn.set(n,g),!i?.flatten)return g;let y=Hc(p);return{...y,results:h(y.results)}}catch(r){if(this.options.debugging?.verbose){let n=r instanceof Error?r:new Error(String(r));console.error("recognize: error",n.message,n.stack)}throw r}}async detect(t,i){this.detector||await this.initSessions();let{crop:r,saveCropsTo:n,unwarp:a,...s}=i??{},o=Object.keys(s).length>0?new ht(this.platform,this.detectionSession,{...this.options.detection,...s},this.options.debugging,this.options.processing?.engine??bi):this.detector,l=await Bn(this.platform,t),u=await this.runUnwarping(l,a),d=u?u.canvas:l,p=u?.status==="unwarped"?u.mapping:null,c=(await o.run(d)).filter(g=>g.width>0&&g.height>0),f=p?c.map(g=>p.boxToSource(g)):c;if(!r&&!n)return{boxes:f};let h=await Wc(this.platform,d,c,{crop:r,saveCropsTo:n});return r?{boxes:f,crops:h}:{boxes:f}}async batchRecognize(t,i){let r=i?.settle??!1,n=[];return await kn(t,{concurrency:Cn(i?.concurrency,this.options.session?.executionProviders),settle:r,signal:i?.signal,onProgress:i?.onProgress,total:Array.isArray(t)?t.length:void 0},a=>this.recognize(a,i),a=>{n[a.index]=a}),r?n:n.map(a=>a.status==="fulfilled"?a.value:void 0)}async*batchRecognizeStream(t,i){let r=qc(),n=(async()=>{try{await kn(t,{concurrency:Cn(i?.concurrency,this.options.session?.executionProviders),settle:i?.settle??!1,signal:i?.signal,onProgress:i?.onProgress,total:Array.isArray(t)?t.length:void 0},a=>this.recognize(a,i),a=>r.push(a)),r.close()}catch(a){r.fail(a)}})();yield*r.drain(),await n}};var rh=new Set(["cpu","wasm"]);function fm(e){return typeof e=="string"?e:e.name}async function nh(e,t,i,r,n){let{onSessionFallback:a,...s}=i??{};try{return await e.InferenceSession.create(t,s)}catch(o){let u=(s.executionProviders??[]).map(fm);if(u.every(y=>rh.has(y))||u.length===0)throw o;let c=u.find(y=>rh.has(y))??(u.includes("wasm")?"wasm":"cpu"),f=o instanceof Error?o.message:String(o);r(`executionProviders=${JSON.stringify(u)} failed (${f}); falling back to ["${c}"].`);let h={...s,executionProviders:[c]};n?.({...h,onSessionFallback:a});let g=await e.InferenceSession.create(t,h);return a?.(o),g}}var Gn=null;function Fn(e){Gn=e}function ge(){if(!Gn)throw new Error('No canvas platform registered. Import "ppu-ocv" (Node), "ppu-ocv/web" (browser), "ppu-ocv/canvas" (Node canvas-only), "ppu-ocv/canvas-web" (browser canvas-only), or "ppu-ocv/canvas-mobile" (React Native / Skia) to auto-register.');return Gn}function ah(e){return typeof e=="object"&&e!==null&&typeof e.getContext=="function"&&typeof e.width=="number"&&typeof e.height=="number"}var Ti={createCanvas(e,t){if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(e,t);if(typeof document<"u"){let i=document.createElement("canvas");return i.width=e,i.height=t,i}throw new Error("No canvas implementation available in this environment.")},async loadImage(e){let t;if(e instanceof ArrayBuffer)t=new Blob([e]);else if(typeof e=="string")t=await(await fetch(e)).blob();else throw new Error("loadImage: unsupported source type");let i=await createImageBitmap(t),r=Ti.createCanvas(i.width,i.height);return r.getContext("2d").drawImage(i,0,0),i.close(),r},isCanvas(e){return typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas}};var ft=class e{static _baseInstance=null;step=0;constructor(){}static getInstance(){return e._baseInstance||(e._baseInstance=new e),e._baseInstance}crop(t){let{bbox:i,canvas:r}=t,n=ge().createCanvas(i.x1-i.x0,i.y1-i.y0);return n.getContext("2d").drawImage(r,i.x0,i.y0,i.x1-i.x0,i.y1-i.y0,0,0,n.width,n.height),n}isDirty(t){let{canvas:i,threshold:r=127.5,majorColorThreshold:n=.97}=t,a=0,s=0,o=this.crop({bbox:{x0:i.width*.1,y0:i.height*.1,x1:i.width*.9,y1:i.height*.9},canvas:i}),u=o.getContext("2d").getImageData(0,0,o.width,o.height).data;for(let p=0;p<u.length;p+=4){let c=u[p],f=u[p+1],h=u[p+2];c>=r&&f>=r&&h>=r?a++:s++}return Math.max(a,s)/(s+a)<n}drawLine(t){let{ctx:i,x:r,y:n,width:a,height:s,lineWidth:o=2,color:l="blue"}=t;i.beginPath(),i.strokeStyle=l,i.lineWidth=o,i.strokeRect(r,n,a,s),i.closePath()}drawContour(t){let{ctx:i,contour:r,strokeStyle:n="red",lineWidth:a=2}=t,s=r.data32S;if(!(s.length<4)){i.strokeStyle=n,i.lineWidth=a,i.beginPath(),i.moveTo(s[0]??0,s[1]??0);for(let o=2;o<s.length;o+=2)i.lineTo(s[o]??0,s[o+1]??0);i.closePath(),i.stroke()}}};async function sh(e){return ah(e)?e:ge().loadImage(e)}async function oh(e){if(e instanceof ArrayBuffer)return e;if(typeof e.toBuffer=="function"){let a=e.toBuffer("image/png"),s=new ArrayBuffer(a.byteLength);return new Uint8Array(s).set(new Uint8Array(a)),s}let t=e.toBlob;if(typeof t=="function")return(await new Promise((s,o)=>{t.call(e,l=>l?s(l):o(new Error("toBlob returned null")),"image/png")})).arrayBuffer();if(typeof e.convertToBlob=="function")return(await e.convertToBlob({type:"image/png"})).arrayBuffer();if(typeof e.toDataURL=="function"){let s=e.toDataURL("image/png").replace(/^data:image\/png;base64,/,""),o=atob(s),l=new ArrayBuffer(o.length),u=new Uint8Array(l);for(let d=0;d<o.length;d++)u[d]=o.charCodeAt(d);return l}let r=e.getContext("2d").getImageData(0,0,e.width,e.height),n=new ArrayBuffer(r.data.byteLength);return new Uint8Array(n).set(new Uint8Array(r.data.buffer,r.data.byteOffset,r.data.byteLength)),n}function lh(e,t,i,r={}){let{foreground:n="light",thresh:a=127,minArea:s=1,maxArea:o=1/0,padding:l,scale:u=1}=r,d=new Uint8Array(t*i),p=[],c=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]],f=h=>{let g=e[h]??0;return n==="light"?g>a:g<=a};for(let h=0;h<i;h++)for(let g=0;g<t;g++){let y=h*t+g;if(d[y]||(d[y]=1,!f(y*4)))continue;let _=[y],m=g,w=g,$=h,b=h,v=0;for(;_.length>0;){let x=_.pop();if(x===void 0)break;v++;let I=x%t,T=(x-I)/t;I<m?m=I:I>w&&(w=I),T<$?$=T:T>b&&(b=T);for(let[O,D]of c){let R=I+O,A=T+D;if(R<0||R>=t||A<0||A>=i)continue;let k=A*t+R;d[k]||(d[k]=1,f(k*4)&&_.push(k))}}if(v>=s&&v<=o){let x=m,I=$,T=w+1,O=b+1;if(l){let D=O-I,R=Math.round(D*(l.vertical??0)),A=Math.round(D*(l.horizontal??0));x=Math.max(0,x-A),I=Math.max(0,I-R),T=Math.min(t,T+A),O=Math.min(i,O+R)}u!==1&&(x=Math.max(0,Math.round(x*u)),I=Math.max(0,Math.round(I*u)),T=Math.round(T*u),O=Math.round(O*u)),p.push({bbox:{x0:x,y0:I,x1:T,y1:O},area:v})}}return p}var mt=class{_canvas;constructor(t){this._canvas=t}get width(){return this._canvas.width}get height(){return this._canvas.height}resize(t){let{width:i,height:r}=t,n=ge().createCanvas(i,r);return n.getContext("2d").drawImage(this._canvas,0,0,i,r),this._canvas=n,this}grayscale(){let{width:t,height:i}=this._canvas,r=this._canvas.getContext("2d").getImageData(0,0,t,i),n=r.data;for(let s=0;s<n.length;s+=4){let o=Math.round(.299*(n[s]??0)+.587*(n[s+1]??0)+.114*(n[s+2]??0));n[s]=o,n[s+1]=o,n[s+2]=o}let a=ge().createCanvas(t,i);return a.getContext("2d").putImageData(r,0,0),this._canvas=a,this}convert(t={}){let{alpha:i=1,beta:r=0}=t;if(i===1&&r===0)return this;let{width:n,height:a}=this._canvas,s=this._canvas.getContext("2d").getImageData(0,0,n,a),o=s.data;for(let u=0;u<o.length;u+=4)o[u]=Math.round((o[u]??0)*i+r),o[u+1]=Math.round((o[u+1]??0)*i+r),o[u+2]=Math.round((o[u+2]??0)*i+r);let l=ge().createCanvas(n,a);return l.getContext("2d").putImageData(s,0,0),this._canvas=l,this}invert(){let{width:t,height:i}=this._canvas,r=this._canvas.getContext("2d").getImageData(0,0,t,i),n=r.data;for(let s=0;s<n.length;s+=4)n[s]=255-(n[s]??0),n[s+1]=255-(n[s+1]??0),n[s+2]=255-(n[s+2]??0);let a=ge().createCanvas(t,i);return a.getContext("2d").putImageData(r,0,0),this._canvas=a,this}threshold(t={}){let{thresh:i=127,maxValue:r=255}=t,{width:n,height:a}=this._canvas,s=this._canvas.getContext("2d").getImageData(0,0,n,a),o=s.data;for(let u=0;u<o.length;u+=4){let p=(o[u]===o[u+1]&&o[u+1]===o[u+2]?o[u]??0:Math.round(.299*(o[u]??0)+.587*(o[u+1]??0)+.114*(o[u+2]??0)))>i?r:0;o[u]=p,o[u+1]=p,o[u+2]=p}let l=ge().createCanvas(n,a);return l.getContext("2d").putImageData(s,0,0),this._canvas=l,this}border(t={}){let{size:i=10,color:r="white"}=t,{width:n,height:a}=this._canvas,s=ge().createCanvas(n+i*2,a+i*2),o=s.getContext("2d");return o.fillStyle=r,o.fillRect(0,0,s.width,s.height),o.drawImage(this._canvas,i,i),this._canvas=s,this}rotate(t){let{angle:i,cx:r=this._canvas.width/2,cy:n=this._canvas.height/2}=t;if(i===0)return this;let{width:a,height:s}=this._canvas,o=ge().createCanvas(a,s),l=o.getContext("2d");return l.save(),l.translate(r,n),l.rotate(-i*Math.PI/180),l.drawImage(this._canvas,-r,-n),l.restore(),this._canvas=o,this}findRegions(t={}){let{width:i,height:r}=this._canvas,n=this._canvas.getContext("2d").getImageData(0,0,i,r).data;return lh(n,i,r,t)}toCanvas(){return this._canvas}static async prepareCanvas(t){return sh(t)}static async prepareBuffer(t){return oh(t)}};Fn(Ti);var Fe=class{pathSeparator="/";ort=Lt;createCanvas(t,i){let r=ge().createCanvas(t,i);return r.getContext.bind(r)("2d",{willReadFrequently:!0}),r}isCanvas(t){return!!t&&typeof t.getContext=="function"}async loadResource(t,i){if(t instanceof ArrayBuffer)return t;let r=typeof t=="string"?t:i,n=await fetch(r,{referrerPolicy:"no-referrer"});if(!n.ok)throw new Error(`Failed to fetch resource from ${r}`);return n.arrayBuffer()}async saveDebugImage(t,i,r){return Promise.resolve()}canvas={prepareCanvas:t=>mt.prepareCanvas(t),createProcessor:t=>new mt(t),getToolkit:()=>ft.getInstance()}};function mm(){return`https://cdn.jsdelivr.net/npm/onnxruntime-web@${J.versions.web??J.versions.common}/dist/`}function Ei(){return typeof globalThis.WorkerGlobalScope=="function"}function gm(){!(typeof window<"u"||Ei())||J.wasm.wasmPaths||(J.wasm.wasmPaths=mm())}gm();async function uh(){if(typeof navigator>"u")return!1;let e=navigator;if(!e.gpu||typeof e.gpu.requestAdapter!="function")return!1;try{let t=await e.gpu.requestAdapter();return t!=null}catch{return!1}}async function Hn(){return await uh()?["webgpu","wasm"]:["wasm"]}var gt=class extends ht{constructor(t,i={},r={}){super(new Fe,t,i,r,"canvas-native")}};var _m=0,ym="<unk>",Ht=8,wm=1.5,$m=2.5;function dh(e){return/\p{L}/u.test(e)?0:/\p{N}/u.test(e)?1:2}function bm(e,t){if(e.length<4)return;let i=[];for(let s=1;s<t.length;s++)i.push((t[s]??0)-(t[s-1]??0));let r=[...i].sort((s,o)=>s-o),n=r[Math.floor(r.length/2)]??0;if(n<=0)return;let a=r.find(s=>s>0)??0;if(!(a<=0))for(let s=e.length-1;s>=1;s--){let o=t[s-1]??0,l=t[s]??0,u=dh(e[s]??"")===dh(e[s-1]??"")?$m:wm;l-o>n+u*a&&e[s]!==" "&&e[s-1]!==" "&&e[s]!==e[s-1]&&(e.splice(s,0," "),t.splice(s,0,(o+l)/2))}}var vm=65248,xm=/[\u2E80-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]/;function Im(e,t){for(let i=e.length-1;i>=1;i--)e[i]===" "&&e[i-1]===" "&&(e.splice(i,1),t.splice(i,1));if(!xm.test(e.join("")))for(let i=0;i<e.length;i++){let r=e[i]?.codePointAt(0)??0;r>=65281&&r<=65374?e[i]=String.fromCodePoint(r-vm):r===12288&&(e[i]=" ")}}function ph(e,t,i,r,n=!1){let a=r.length,s=a-1,o=[],l=-1,u=0,d=0,p=[];for(let f=0;f<t;f++){let h=f*i,g=e[h],y=0;for(let _=1;_<i;_++){let m=e[h+_];m>g&&(g=m,y=_)}if(y===_m||y===l){l=y;continue}if(y>=0&&y<a){n&&y!==s&&(e[h+s]??0)>.001&&o[o.length-1]!==" "&&(o.push(" "),p.push((f+.5)/t));let _=r[y]??"";y===s?_!==ym&&(o.push(" "),u+=g,d++,p.push((f+.5)/t)):(o.push(_),u+=g,d++,p.push((f+.5)/t))}l=y}bm(o,p),Im(o,p);let c=d>0?u/d:0;return{text:o.join(""),confidence:c,positions:p}}function Sm(e){let t=e.length;for(;t>0&&e[t-1]==="";)t--;return e.slice(0,t)}function ch(e,t){if(e.length===t)return e;let i=Sm(e);if(i.length===t)return i;let r=["",...i[0]===""?i.slice(1):i];return r.length===t-1&&r.push(""),r}function hh(e,t,i,r=!1,n=!1){let a=e.data,s=e.dims,o=s[1],l=s[2]??i;if(!t)return{text:"",confidence:0,positions:[]};let u=ch(t,l);return u.length!==l&&r&&console.warn(`Warning: Model output classes (${l}) does not match dictionary length (${t.length}).
 Consider using our model & dictionary catalogue at https://github.com/PT-Perkasa-Pilar-Utama/ppu-paddle-ocr-models.`),ph(a,o,l,u,n)}function fh(e,t,i,r,n=!1){let a=ch(r,i);return ph(e,t,i,a,n)}async function ki(e,t,i,r){let n=e.width,a=e.height;if(a===0||n===0)throw new Error(`Crop dimensions are zero: ${n}x${a}`);let s=n/a,o=Math.max(Ht,Math.round(t*s));if(i){let d=new i.ImageProcessor(e);try{d.resize({width:o,height:t});let p=d.toMat();return p.isContinuous()&&(p.channels()===4||p.channels()===1)?{imageTensor:Em(p,o,t),tensorWidth:o,tensorHeight:t}:{imageTensor:mh(d.toCanvas(),o,t),tensorWidth:o,tensorHeight:t}}finally{d.destroy()}}let l=r(e).resize({width:o,height:t});return{imageTensor:Tm(l,o,t),tensorWidth:o,tensorHeight:t}}function Tm(e,t,i){let r=e.toCanvas();return mh(r,t,i)}function mh(e,t,i){let a=e.getContext("2d").getImageData(0,0,t,i).data,s=i*t,o=new Float32Array(3*s),l=1/127.5;for(let u=0,d=0;u<s;u++,d+=4)o[u]=(a[d]??0)*l-1;return o.copyWithin(s,0,s),o.copyWithin(s*2,0,s),o}function Em(e,t,i){let r=e.channels(),n=e.data,a=i*t,s=new Float32Array(3*a),o=1/127.5;for(let l=0,u=0;l<a;l++,u+=r)s[l]=n[u]*o-1;return s.copyWithin(a,0,a),s.copyWithin(a*2,0,a),s}async function jt(e,t,i){let r=t.options.imageHeight??48,n=Math.max(1,t.options.recBatchSize??6),a=i??t.options.charactersDictionary??[],s=t.options.spaceRecovery??!1,o=t.engine==="opencv"?t.platform.imageProcessor:void 0,l=await Promise.all(e.map(p=>ki(p,r,o,t.platform.canvas.createProcessor.bind(t.platform.canvas)))),u=l.map((p,c)=>c).sort((p,c)=>{let f=l[p]?.tensorWidth??0,h=l[c]?.tensorWidth??0;return f-h}),d=Array.from({length:e.length});for(let p=0;p<u.length;p+=n){let c=u.slice(p,p+n),f=Math.max(...c.map(_=>l[_]?.tensorWidth??1)),h=r*f,g=new Float32Array(c.length*3*h);c.forEach((_,m)=>{let w=l[_];if(!w)return;let $=m*3*h;for(let b=0;b<3;b++)for(let v=0;v<r;v++){let x=(b*r+v)*w.tensorWidth,I=$+(b*r+v)*f;g.set(w.imageTensor.subarray(x,x+w.tensorWidth),I);let T=w.imageTensor[x+w.tensorWidth-1]??0;g.fill(T,I+w.tensorWidth,I+f)}});let y;try{y=new t.platform.ort.Tensor("float32",g,[c.length,3,r,f]);let _=await t.runInference(y),[,m,w]=_.dims,$=_.data,b=(m??0)*(w??0);c.forEach((v,x)=>{let I=(l[v]?.tensorWidth??f)/f,T=Math.max(1,Math.min(m??0,Math.ceil((m??0)*I)));d[v]=fh($.subarray(x*b,x*b+T*(w??0)),T,w??0,a,s)})}finally{y?.dispose()}}return d}function gh(e){let i=e.inputMetadata?.[0]?.shape?.[0];return typeof i!="number"||i<0}function zi(e,t){if(!(t.options.rotateVerticalCrops??!0)||e.height/e.width<1.5)return e;let i=t.platform.createCanvas(e.height,e.width),r=i.getContext("2d");return r.translate(0,e.width),r.rotate(-Math.PI/2),r.drawImage(e,0,0),i}function Kt(e,t,i){return i.getToolkit().crop({bbox:{x0:t.x,y0:t.y,x1:t.x+t.width,y1:t.y+t.height},canvas:e})}async function km(e,t,i){let r=t.options.imageHeight??48,n=t.engine==="opencv"?t.platform.imageProcessor:void 0,{imageTensor:a,tensorWidth:s,tensorHeight:o}=await ki(e,r,n,t.platform.canvas.createProcessor.bind(t.platform.canvas)),l;try{l=new t.platform.ort.Tensor("float32",a,[1,3,o,s]);let u=await t.runInference(l),d=i??t.options.charactersDictionary??[];return hh(u,d,s,t.debugging.verbose)}finally{l?.dispose()}}function Ci(e){return[...e].sort((t,i)=>Math.abs(t.box.y-i.box.y)<(t.box.height+i.box.height)/4?t.box.x-i.box.x:t.box.y-i.box.y)}async function _h(e,t,i,r,n){let a=i.debugging.debugFolder?`${i.debugging.debugFolder}${i.platform.pathSeparator}crops`:"";if(i.debugging.debug&&a){let o=i.platform.canvas.getToolkit();"clearOutput"in o&&typeof o.clearOutput=="function"&&o.clearOutput(a)}if(!i.debugging.debug){let o=t.map(({box:d})=>zi(Kt(e,d,i.platform.canvas),i)),l=await jt(o,i,n),u=t.map(({box:d},p)=>({text:l[p]?.text??"",box:d,confidence:l[p]?.confidence??0}));return Ci(u)}let s=[];for(let{box:o,index:l}of t){let u=await r(e,o,l,t.length,a,n);u!==null&&s.push(u)}return Ci(s)}async function yh(e,t,i,r){let n=zn(t),a=[],s=[];for(let u of n){let d=u[0];if(d)if(u.length===1)s.push(zi(Kt(e,d.box,i.platform.canvas),i)),a.push({lineBoxes:u,cropWidths:null});else{let{mergedCanvas:p,cropWidths:c}=On(e,u,i.platform.createCanvas.bind(i.platform),i.platform.canvas);s.push(p),a.push({lineBoxes:u,cropWidths:c})}}let o=await jt(s,i,r),l=[];return a.forEach((u,d)=>{let p=o[d];if(p)if(u.cropWidths===null){let c=u.lineBoxes[0];c&&l.push({text:p.text,box:c.box,confidence:p.confidence})}else{let c=An(p.text,p.positions,u.cropWidths);for(let f=0;f<u.lineBoxes.length;f++){let h=u.lineBoxes[f];h&&l.push({text:(c[f]??"").trim(),box:h.box,confidence:p.confidence})}}}),Ci(l)}async function wh(e,t,i,r){let n=zn(t),a=i.options.imageHeight??48,s=20,o=[];for(let h of n)if(h.length===1){let g=h[0];if(!g)continue;let y=Kt(e,g.box,i.platform.canvas);o.push({canvas:y,boxes:h,cropWidths:[y.width]})}else{let{mergedCanvas:g,cropWidths:y}=On(e,h,i.platform.createCanvas.bind(i.platform),i.platform.canvas);o.push({canvas:g,boxes:h,cropWidths:y})}let l=o.map(({canvas:h,boxes:g,cropWidths:y},_)=>{let m=h.width/h.height,w=Math.max(Ht,Math.round(a*m));return{canvas:h,boxes:g,cropWidths:y,resizedWidth:w,originalHeight:h.height,index:_}}),u=Math.max(...l.map(h=>h.resizedWidth)),d=i.options.crossLineWidthFactor??1.5,p=Math.round(u*d),c=Kc(l,h=>h.resizedWidth,p,s),f=[];for(let h of c){let g=[...h].sort((A,k)=>A.index-k.index),y=Math.max(...g.map(A=>A.originalHeight)),_=g.map(A=>{if(A.originalHeight>=y)return A.resizedWidth;let k=y/A.originalHeight;return Math.max(Ht,Math.round(A.resizedWidth*k))}),w=_.reduce((A,k)=>A+k,0)+s*(g.length-1),$=i.platform.createCanvas(w,a),b=$.getContext("2d");b.fillStyle="white",b.fillRect(0,0,w,a);let v=0;for(let A=0;A<g.length;A++){let k=g[A],B=_[A];k===void 0||B===void 0||(b.drawImage(k.canvas,0,0,k.canvas.width,k.canvas.height,v,0,B,a),v+=B,A<g.length-1&&(v+=s))}let{text:x,confidence:I,positions:T}=await km($,i,r),O=[],D=[];for(let A=0;A<g.length;A++){let k=g[A],B=_[A];if(!k||B===void 0)continue;let U=B/k.canvas.width;for(let P=0;P<k.boxes.length;P++){let K=k.boxes[P];if(!K)continue;let L=(k.cropWidths[P]??0)*U;P===k.boxes.length-1&&A<g.length-1&&(L+=s),O.push(L),D.push(K)}}let R=An(x,T,O);for(let A=0;A<D.length;A++){let k=D[A];k&&f.push({text:(R[A]??"").trim(),box:k.box,confidence:I})}}return Ci(f)}var Oi=class{options;debugging;session;platform;engine;constructor(t,i,r={},n={},a="opencv"){this.platform=t,this.session=i,this.options={...Vt,...r},this.debugging={...Ge,...n},a==="opencv"&&!this.platform.imageProcessor?this.engine="canvas-native":this.engine=a}log(t){this.debugging.verbose&&console.log(`[RecognitionService] ${t}`)}async run(t,i,r,n="per-line",a){this.log("Starting text recognition process");try{let s;this.platform.isCanvas(t)?s=t:this.engine==="opencv"&&this.platform.imageProcessor?s=await this.platform.imageProcessor.prepareCanvas(t):s=await this.platform.canvas.prepareCanvas(t);let o=this.filterValidBoxes(i);if(o.length===0)return[];let{canvas:l,ratio:u}=this.buildCropCanvas(s),d=u===1?o:o.map(h=>({...h,box:bh(h.box,u)})),p=this.buildContext(a),c;switch(n){case"cross-line":c=await wh(l,d,p,r);break;case"per-line":c=await yh(l,d,p,r);break;case"per-box":default:c=await _h(l,d,p,(h,g,y,_,m,w)=>this.processBox(h,g,y,_,m,p,w),r)}u!==1&&(c=c.map(h=>({...h,box:bh(h.box,1/u)})));let f=a?.minimumConfidence??this.options.minimumConfidence??Vt.minimumConfidence??$h;return f>$h?c.filter(h=>{let g=/[\p{L}\p{N}]/u.test(h.text)?f:Math.min(Cm,f+Om);return h.confidence>=g}):c}catch(s){return console.error("Error during text recognition:",s instanceof Error?s.message:String(s)),[]}}buildContext(t){let i={...this.options,...t?.spaceRecovery!==void 0?{spaceRecovery:t.spaceRecovery}:{},...t?.rotateVerticalCrops!==void 0?{rotateVerticalCrops:t.rotateVerticalCrops}:{},...t?.recBatchSize!==void 0?{recBatchSize:t.recBatchSize}:{}};return{platform:this.platform,options:gh(this.session)?i:{...i,recBatchSize:zm},debugging:this.debugging,engine:this.engine,runInference:r=>this.runInference(r)}}filterValidBoxes(t){return t.map((i,r)=>({box:i,index:r})).filter(({box:i,index:r})=>this.isValidBox(i,r))}buildCropCanvas(t){let{width:i,height:r}=t,n=this.options.maxCropSourceSideLength??2e3,{width:a,height:s,ratio:o}=ct(i,r,n);if(o===1)return{canvas:t,ratio:1};let l=this.platform.createCanvas(a,s);return l.getContext("2d").drawImage(t,0,0,i,r,0,0,a,s),{canvas:l,ratio:o}}async processBox(t,i,r,n,a,s,o){let l=Date.now();try{let u=zi(Kt(t,i,this.platform.canvas),s),[d]=await jt([u],s,o),p=d?.text??"",c=d?.confidence??0;if(this.debugging.debug&&a){await this.platform.saveDebugImage(u,`crop_${String(r).padStart(3,"0")}.png`,a);let f=Date.now()-l;this.log(`Box ${r+1}/${n}: [x:${i.x}, y:${i.y}, w:${i.width}, h:${i.height}]
	 -> "${p}" (processed in ${f}ms)
`)}return{text:p,box:i,confidence:c}}catch(u){let d=u instanceof Error?u:new Error(String(u));return console.error(`Error processing box ${r+1}: ${d.message}`,d.stack),null}}isValidBox(t,i){return t.width<=0||t.height<=0?(console.warn(`Skipping invalid box ${i+1}: w=${t.width}, h=${t.height}`),!1):!0}async runInference(t){let i=this.options.mainThreadYieldMs??0;i>0&&await new Promise(o=>setTimeout(o,i));let r={x:t},n=await this.session.run(r),a=Object.keys(n)[0],s=a?n[a]:void 0;if(!s)throw new Error(`Recognition output tensor '${a}' not found. Available keys: ${Object.keys(n)}`);return s}},$h=0,Cm=1,zm=1,Om=.3;function bh(e,t){return{x:Math.round(e.x*t),y:Math.round(e.y*t),width:Math.max(1,Math.round(e.width*t)),height:Math.max(1,Math.round(e.height*t))}}function Am(e,t=typeof window<"u"&&!Ei()){return t?{mainThreadYieldMs:Rc,...e}:e}var _t=class extends Oi{constructor(t,i={},r={}){super(new Fe,t,Am(i),r,"canvas-native")}};var Rm={graphOptimizationLevel:"all"},yt=class extends Si{constructor(t){super(new Fe,t),(this.options.session===void 0||Object.keys(this.options.session).length===0)&&(this.options.session=Rm)}async initSessions(){throw new Error("Initialization is handled proactively in PaddleOcrService. Call initialize() instead.")}async _loadResource(t,i){if(t instanceof ArrayBuffer)return this.log("Loading resource from ArrayBuffer"),t;let r=typeof t=="string"?t:i;return this.log(`Fetching resource from URL: ${r}`),Tn(r)}async _resolveSessionExecutionProviders(){let t=this.options.session??{};if(t.executionProviders&&t.executionProviders.length>0){this.log(`Using user-provided executionProviders: ${JSON.stringify(t.executionProviders)}`);return}let i=await Hn();this.options.session={...t,executionProviders:i},this.log(`Resolved executionProviders: ${JSON.stringify(i)}`)}async _createSession(t){return nh(Lt,t,this.options.session,i=>console.warn(`[PaddleOcrService] ${i}`),i=>this.options.session=i)}async initialize(){try{this.log("Initializing PaddleOcrService (Web)..."),await this._resolveSessionExecutionProviders();let[t,i,r]=await Promise.all([this._loadResource(this.options.model?.detection,De.detection),this._loadResource(this.options.model?.recognition,De.recognition),this._loadResource(this.options.model?.charactersDictionary,De.charactersDictionary)]),[n,a]=await Promise.all([this._createSession(new Uint8Array(t)),this._createSession(new Uint8Array(i)),this.initializeUnwarping((o,l)=>this._loadResource(o,l),o=>this._createSession(o))]);this.detectionSession=n,this.recognitionSession=a,this.options.model&&(this.options.model.detection=t),this.options.model&&(this.options.model.recognition=i),this.log(`Detection ONNX model loaded successfully
	input: ${n.inputNames}
	output: ${n.outputNames}`),this.log(`Recognition ONNX model loaded successfully
	input: ${a.inputNames}
	output: ${a.outputNames}`);let s=Wt(r);if(s.length===0)throw new Error("Character dictionary is empty or could not be loaded.");this.options.model&&(this.options.model.charactersDictionary=r),this.options.recognition&&(this.options.recognition.charactersDictionary=s),this.log(`Character dictionary loaded with ${s.length} entries.`),this.detector=new gt(n,this.options.detection,this.options.debugging),this.recognitor=new _t(a,this.options.recognition,this.options.debugging),this.options.model&&(this.options.model.detection=void 0),this.options.model&&(this.options.model.recognition=void 0)}catch(t){throw console.error("Failed to initialize PaddleOcrService Web:",t),t}}async changeDetectionModel(t){this.log("Changing detection model...");let i=await this._loadResource(t,De.detection);await this.detectionSession?.release(),this.detectionSession=await this._createSession(new Uint8Array(i)),this.detector=new gt(this.detectionSession,this.options.detection,this.options.debugging),this.options.model&&(this.options.model.detection=i),this.log("Detection model changed successfully.")}async changeRecognitionModel(t){this.log("Changing recognition model...");let i=await this._loadResource(t,De.recognition);await this.recognitionSession?.release(),this.recognitionSession=await this._createSession(new Uint8Array(i)),this.recognitor=new _t(this.recognitionSession,this.options.recognition,this.options.debugging),this.options.model&&(this.options.model.recognition=i),this.log("Recognition model changed successfully.")}async changeTextDictionary(t){this.log("Changing text dictionary...");let i=await this._loadResource(t,De.charactersDictionary),r=Wt(i);if(r.length===0)throw new Error("Character dictionary is empty or could not be loaded.");this.options.model&&(this.options.model.charactersDictionary=i),this.options.recognition&&(this.options.recognition.charactersDictionary=r),this.log(`Character dictionary changed successfully with ${r.length} entries.`)}async recognize(t,i){return super.recognize(t,i)}};async function jn(e,t){let i=e();try{return await i.initialize(),await t(i)}finally{await i.destroy()}}function Kn(e){if(!e)return{paddle:{},perCall:{}};let{model:t,detection:i,recognition:r,debugging:n,session:a,processing:s,unwarping:o,...l}=e;return{paddle:{model:t,detection:i,recognition:r,debugging:n,session:a,processing:s,unwarping:o},perCall:l}}function V_(e,t){let{paddle:i,perCall:r}=Kn(t);return jn(()=>new yt(i),n=>r.flatten?n.recognize(e,{...r,flatten:!0}):n.recognize(e,{...r,flatten:!1}))}function q_(e,t){let{paddle:i,perCall:r}=Kn(t);return jn(()=>new yt(i),n=>n.detect(e,r))}export{Ge as DEFAULT_DEBUGGING_OPTIONS,$i as DEFAULT_DETECTION_OPTIONS,wa as DEFAULT_MODEL,De as DEFAULT_MODEL_URLS,qt as DEFAULT_PADDLE_OPTIONS,bi as DEFAULT_PROCESSING_ENGINE,Mc as DEFAULT_PROCESSING_OPTIONS,Vt as DEFAULT_RECOGNITION_OPTIONS,Bc as DEFAULT_UNWARPING_OPTIONS,ae as DICT_BASE_URL,gt as DetectionService,G as MODEL_BASE_URL,Sh as MODEL_PRESETS,yt as PaddleOcrService,_t as RecognitionService,Bi as UNWARPING_MODEL_URL,la as V3_JAPANESE_MOBILE_MODEL,oa as V3_MOBILE_MODEL,ra as V4_EN_MOBILE_MODEL,na as V4_MOBILE_MODEL,sa as V4_SERVER_DOC_MODEL,aa as V4_SERVER_MODEL,ua as V5_ARABIC_MOBILE_MODEL,da as V5_CYRILLIC_MOBILE_MODEL,pa as V5_DEVANAGARI_MOBILE_MODEL,Jn as V5_EN_MOBILE_INT8_MODEL,Yn as V5_EN_MOBILE_MODEL,ea as V5_EN_SERVER_MODEL,ha as V5_ESLAV_MOBILE_MODEL,ca as V5_GREEK_MOBILE_MODEL,fa as V5_KOREAN_MOBILE_MODEL,ma as V5_LATIN_MOBILE_MODEL,ta as V5_MOBILE_MODEL,ia as V5_SERVER_MODEL,ga as V5_TAMIL_MOBILE_MODEL,_a as V5_TELUGU_MOBILE_MODEL,ya as V5_THAI_MOBILE_MODEL,Qn as V6_MEDIUM_MODEL,Zn as V6_SMALL_MODEL,Di as V6_TINY_MODEL,q_ as detect,Hn as getDefaultWebExecutionProviders,uh as isWebGpuAvailable,Ei as isWebWorker,V_ as ocr};
/*! Bundled license information:

onnxruntime-web/dist/ort.min.mjs:
  (*!
   * ONNX Runtime Web v1.23.2
   * Copyright (c) Microsoft Corporation. All rights reserved.
   * Licensed under the MIT License.
   *)

onnxruntime-web/dist/ort.min.mjs:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
*/
