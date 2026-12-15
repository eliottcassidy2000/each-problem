# Packed Gilbreath replay through the first fifteen million primes

This independently matches the [ten-million appendable check](https://github.com/eliottcassidy2000/math/blob/814c5d167b6321a34fd6b02f8da396f3308fa2c1/research/gilbreath_cap_handoff_composable_boundary_summaries_20261215.md) at eight and ten million, and extends the finite test to fifteen million. Counts include 2 and start with the prime row at depth zero.

| Prefix length | Last prime | First cap 8 | First cap 6 | First cap 4 |
|---:|---:|---:|---:|---:|
| 8,000,000 | 141,650,939 | 169 | 171 | 172 |
| 10,000,000 | 179,424,673 | 169 | 171 | 172 |
| 12,000,000 | 217,645,177 | 229 | 230 | 235 |
| 15,000,000 | 275,604,541 | 229 | 230 | 235 |

The leading entry is checked on every row up to the cap-four entry. On each certified cap-four row the first off-wall entry is 2. Divide the off-wall tape by two. Heights are then in {0,1,2}, with its first entry 1. Inside such a tape, any hull containing a 1 cannot output 2: if both parents contain odd seeds, they are binary by induction; if exactly one does, its odd input is at the exposed endpoint and that parent has odd parity, hence height 1. Therefore no subsequent left off-wall driver exceeds 1 in divided units, and the anchored wall keeps its leading one for the rest of the finite tape.

## The first expiring certificate is a different large gap

The depth-172 cap first expires at rank **10,655,463**, with a height **58** in the cone ending at 191,913,031. The larger-parent ancestry of that height starts at the 248 gap between **191,912,783 and 191,913,031** and loses 190 total. The same gap gives 60 at depth 169, 24 at depth 203, and 8 at depth 216 in cones with that fixed right endpoint. It also feeds the later cap-eight/6/4 breakers with endpoints 191,913,563, 191,913,871 and 191,913,641. So improving the earlier 180-gap analysis cannot by itself extend the depth-172 cap. The listed rank fixes the first prefix containing the obstruction, not a wall failure.

## Four independent absolute differences in one word

Keep the leading wall entry separate and pack four normalized off-wall heights in byte lanes of a 32-bit word. The maximum initial half-gap in this scan is 124; all subsequent divided heights remain ≤124 by the maximum bound. With H=0x80808080 and bytes of x and y <128, the subtraction (x|H)−y cannot borrow between lanes: each individual lane value is 128+x_i−y_i in [1,255]. XOR with H gives the local signed difference bits. Expand each sign bit to a byte mask, invert only its negative lanes and add one to those lanes. No carry crosses a lane, so the resulting word contains the four exact magnitudes. The code checks 120,000 scalar lane comparisons before the prime replay. It uses about one packed word update per four scalar folds; this is not a wall-clock speed claim or a substitute for [the staggered-boundary](https://github.com/eliottcassidy2000/math/blob/814c5d167b6321a34fd6b02f8da396f3308fa2c1/research/gilbreath_cap_handoff_composable_boundary_summaries_20261215.md) approach. See the [SWAR dissertation](https://aggregate.ece.engr.uky.edu/SWAR/Dis/dissertation.pdf#page=65) for the separate general packed-arithmetic setting.

## Replay

```js

function run(G=[8000000,10000000,12000000,15000000],lim=284000000){
 const n=G.at(-1),S=new Uint8Array((lim>>1)+1),P=new Uint32Array(n),len0=n-2,
   a=new Uint8Array(4*(Math.ceil(len0/4)+1)),W=new Uint32Array(a.buffer);
 if(new Uint32Array(Uint8Array.of(1,0,0,0).buffer)[0]!==1)throw Error("endian");
 for(let p=3;p*p<=lim;p+=2)if(!S[p>>1])for(let k=p*p;k<=lim;k+=2*p)S[k>>1]=1;
 P[0]=2;P[1]=3;let count=2,last=3,max=0;
 for(let p=5;p<=lim&&count<n;p+=2)if(!S[p>>1]){P[count]=p;const v=(p-last)>>1;a[count-2]=v;max=Math.max(v,max);last=p;count++;}
 if(count!==n||max>127)throw Error("input "+count+" "+max);
 function f(x,y){
  const d=((x|0x80808080)-y)^0x80808080;
  const neg=(d&0x80808080)>>>7;return (d^Math.imul(255,neg))+neg;
 }
 let state=123;for(let k=0;k<30000;k++){
  state=(Math.imul(state,1664525)+1013904223)>>>0;const x=state&0x7f7f7f7f;
  state=(Math.imul(state,1664525)+1013904223)>>>0;const y=state&0x7f7f7f7f,z=f(x,y);
  for(let i=0;i<32;i+=8)if(((z>>>i)&255)!==Math.abs(((x>>>i)&255)-((y>>>i)&255)))throw Error("packed");
 }
 const o=G.map(k=>({k,last:P[k-1]}));let h=1,L=len0;const frontier=[];
 for(let d=1;!o.every(v=>v.cap4!==undefined);d++){
  if(h!==1)throw Error("wall "+d);
  // Find the first offender to each cap only once for the maximal array.
  let j0=-1,j1=-1,j2=-1;
  for(let j=0;j<L;j++){
   const v=a[j];if(v>2&&j0<0)j0=j;
   if(v>3&&j1<0)j1=j;
   if(v>4){j2=j;break;}
  }
  if(d>=168)frontier.push([d,...[j0,j1,j2].map(j=>j<0?null:[j+d+2,P[j+d+1],2*a[j]])]);
  for(const v of o){
   const M=v.k-d-1;
   for(const [H,j] of [[4,j0],[6,j1],[8,j2]])if((j<0||j>=M)&&v["cap"+H]===undefined){
    v["cap"+H]=d;
    if(H===4){let k=0;while(k<M&&!a[k])k++;if(k<M&&a[k]!==1)throw Error("not certified "+v.k);
     v.firstNonzero=k<M?[k,2*a[k]]:null;
    }
   }
  }
  if(d===100||d===160)text({depth:d,frontier:frontier.at(-1)??null});
  h=Math.abs(h-2*a[0]);
  for(let j=0,k=Math.ceil((L-1)/4);j<k;j++){const x=W[j],y=(x>>>8)|(W[j+1]<<24);W[j]=f(x,y);}
  L--;
 }
 return {max,o,frontier};}

console.log(JSON.stringify(run(),null,2));
```

Local independent trace by trial division:
```js

function local(){
 const U=191913871,L=191905000,p=[];for(let x=L|1;x<=U;x+=2){let y=3;for(;y*y<=x&&x%y;y+=2){}if(y*y>x)p.push(x);}
 return [[169,191913031],[172,191913031],[203,191913031],[216,191913031],[225,191913563],[229,191913871],[234,191913641]].map(([t,last])=>{
  const j=p.indexOf(last),s=j-t;if(s<0)throw Error("range");
  const v=p.slice(s,j+1),T=[v.slice(1).map((x,i)=>x-v[i])];let a=T[0];while(a.length>1){a=a.slice(1).map((x,i)=>Math.abs(x-a[i]));T.push(a);}
  let k=0,z=0,m=0;
  for(let u=T.length-1;u>0;u--){const l=T[u-1][k],r=T[u-1][k+1];z+=Math.min(l,r);m+=+(Math.min(l,r)>0);k+=+(r>l);}
  return {t,last,start:v[0],orig:v.slice(k,k+2),raw:T[0][k],max:Math.max(...T[0]),h:a[0],toll:z,nonzero:m};
 });}

console.log(local());
```

This certifies only the stated finite prefix. It does not bound cap entry at unbounded prime ranks.
