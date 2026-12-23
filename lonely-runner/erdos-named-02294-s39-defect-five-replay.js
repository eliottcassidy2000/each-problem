// Reproduce defect-d strict-null pruning at h=1/14, d=1,...,5.
// Node/ordinary JS; rational endpoints are integer pairs. No external libraries.
// Run node erdos-named-02294-s39-defect-five-replay.js
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],min=(a,b)=>cmp(a,b)<0?a:b,max=(a,b)=>cmp(a,b)>0?a:b;
function carve(I,w){
 let out=[];
 for(let [a,b] of I){
  let lo=Math.max(0,Math.floor(a[0]*w/a[1])-1),hi=Math.min(w-1,Math.floor(b[0]*w/b[1])+1);
  for(let k=lo;k<=hi;k++){
   let u=max(a,[14*k+1,14*w]),v=min(b,[14*k+13,14*w]);
   if(cmp(u,v)<0)out.push([u,v]);
  }
 }
 return out;
}
function longest(I){let a=0,b=1;for(let [u,v] of I){let c=v[0]*u[1]-u[0]*v[1],d=u[1]*v[1];if(c*b>a*d){a=c;b=d}}return[a,b]}
function comb(N,k,cb){let arr=[];function rec(i,j){if(j===k){cb(arr.slice());return}for(let a=i;a<=N-(k-j)+1;a++){arr.push(a);rec(a+1,j+1);arr.pop()}}rec(1,0)}
for(let d=1;d<=5;d++){
 let stats={d,cores:0,nodes:Array(d+1).fill(0),caps:Array(d+1).fill(0),hits:[],intermediate:[],maxSpeed:0};
 comb(13,13-d,C=>{
   stats.cores++;let I=[[[0,1],[1,1]]];for(let w of C)I=carve(I,w);
   function rec(I,k,last,E){
    stats.nodes[k]++;
    if(!I.length){if(k===0)stats.hits.push(E);else stats.intermediate.push({k,E});return}
    if(k===0)return;
    let [a,b]=longest(I),N=6*k*b,D=7*(7-k)*a,B=Math.floor(N/D);
    if(!(Number.isSafeInteger(N)&&Number.isSafeInteger(D)&&B*D<=N&&(B+1)*D>N&&B<=200))throw Error("bound arithmetic");
    stats.caps[k]=Math.max(stats.caps[k],B);
    for(let w=last+1;w<=B;w++){stats.maxSpeed=Math.max(stats.maxSpeed,w);rec(carve(I,w),k-1,w,[...E,w])}
   }
   rec(I,d,13,C);
 });
 console.log(JSON.stringify(stats));
 if(stats.intermediate.length || stats.hits.length !== (d===1?1:0))throw Error("unexpected hit");
}
