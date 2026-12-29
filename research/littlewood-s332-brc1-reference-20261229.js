/* BRC1: bounded integer rank codec, independent reference implementation.
   Known packet: magic BRC1, u16 H,W, u8 B, u8 mode, u32 payload bit length;
   payload bits MSB first, zero byte padding. B=1 or8. No pickle or zlib. */
const MAX_PIXELS = 1<<20;
function choose(n,k) {
 if(k<0||k>n)return 0n;
 k=Math.min(k,n-k);let a=1n;
 for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);
 return a;
}
function width(x){return x<=1n?0:(x-1n).toString(2).length}
function put(x,w){return w?BigInt(x).toString(2).padStart(w,"0"):""}
function rank(b,k){let x=0n;for(let i=0;i<b.length;i++)if(b[i]){x+=choose(b.length-i-1,k);k--}return x}
function unrank(n,k,x){
 if(k<0||k>n||x<0n||x>=choose(n,k))throw Error("invalid rank");
 let b=[];for(let i=0;i<n;i++){let c=choose(n-i-1,k);
  if(x<c)b.push(0);else{b.push(1);x-=c;k--}}
 if(x||k)throw Error("invalid rank");
 return b;
}
function shape(H,W,B){if(!Number.isInteger(H)||!Number.isInteger(W)||H<1||W<1||H>65535||W>65535||H*W>MAX_PIXELS||(B!==1&&B!==8))throw Error("invalid shape")}
function rings(H,W){
 let cr=H>>1,cc=W>>1,R=Array.from({length:Math.max(cr,cc)+1},()=>[]);
 for(let r=0;r<H;r++)for(let c=0;c<W;c++)R[Math.max(Math.abs(r-cr),Math.abs(c-cc))].push(r*W+c);
 return R;
}
function predict(a,H,W,i,k){
 let cr=H>>1,cc=W>>1,r=Math.floor(i/W),c=i%W,ones=0,num=0;
 for(let x=r-1;x<=r+1;x++)for(let y=c-1;y<=c+1;y++)
 if(x>=0&&x<H&&y>=0&&y<W&&Math.max(Math.abs(x-cr),Math.abs(y-cc))<k){
  num++;ones+=a[x*W+y];
 }
 return +(2*ones>num);
}
function encodeBRC(input,H,W,B){
 shape(H,W,B);
 if(input.length!==H*W)throw Error("invalid input length");
 let a=Array.from(input);
 if(a.some(v=>!Number.isInteger(v)||v<0||v>=(1<<B)))throw Error("invalid sample");
 let raw=a.map(v=>put(v,B)).join(""),R=rings(H,W),chunks=[];
 let h=a.map(v=>v^(v>>2));
 for(let j=B-1;j>=0;j--){
  let plane=h.map(v=>(v>>j)&1);
  for(let k=0;k<R.length;k++){
   let bits=R[k].map(i=>plane[i]^predict(plane,H,W,i,k)),w=bits.reduce((s,x)=>s+x,0),n=bits.length;
   chunks.push(put(w,width(BigInt(n+1))),put(rank(bits,w),width(choose(n,w))));
  }
 }
 let ring=chunks.join(""),mode=ring.length<raw.length?1:0,bits=mode?ring:raw,len=bits.length;
 let bytes=new Uint8Array(14+Math.ceil(len/8));bytes.set([66,82,67,49]);
 let view=new DataView(bytes.buffer);view.setUint16(4,H);view.setUint16(6,W);bytes[8]=B;bytes[9]=mode;view.setUint32(10,len);
 for(let i=0;i<len;i++)if(bits[i]==="1")bytes[14+(i>>3)]|=1<<(7-(i&7));
 return bytes;
}
function decodeBRC(bytes){
 if(!(bytes instanceof Uint8Array)||bytes.length<14||[66,82,67,49].some((v,i)=>bytes[i]!==v))throw Error("invalid header");
 let view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),H=view.getUint16(4),W=view.getUint16(6),B=bytes[8],mode=bytes[9],len=view.getUint32(10);
 shape(H,W,B);
 if(mode>1||len>H*W*B||bytes.length!==14+Math.ceil(len/8))throw Error("invalid payload length");
 if(len%8&&bytes.at(-1)&((1<<(8-len%8))-1))throw Error("nonzero padding");
 let pos=0;
 function read(w){if(pos+w>len)throw Error("truncated");let x=0n;for(let i=0;i<w;i++,pos++)x=(x<<1n)|BigInt(bytes[14+(pos>>3)]>>(7-(pos&7))&1);return x}
 let a=new Uint8Array(H*W);
 if(!mode){
  if(len!==H*W*B)throw Error("invalid raw length");
  for(let i=0;i<a.length;i++)a[i]=Number(read(B));
 }else{
  let R=rings(H,W);
  for(let j=B-1;j>=0;j--){
   let plane=new Uint8Array(H*W);
   for(let k=0;k<R.length;k++){
    let n=R[k].length,w=Number(read(width(BigInt(n+1))));
    if(w>n)throw Error("invalid weight");
    let residual=unrank(n,w,read(width(choose(n,w))));
    for(let i=0;i<n;i++){let v=R[k][i];plane[v]=residual[i]^predict(plane,H,W,v,k)}
   }
   for(let i=0;i<a.length;i++)a[i]|=plane[i]<<j;
  }
  for(let i=0;i<a.length;i++){let h=a[i],x=h;for(let j=2;j<B;j+=2)x^=h>>j;a[i]=x}
 }
 if(pos!==len)throw Error("trailing data");
 return {H,W,B,pixels:a};
}

// For CommonJS users:
if(typeof module!=='undefined'&&module.exports)module.exports={encodeBRC,decodeBRC};
