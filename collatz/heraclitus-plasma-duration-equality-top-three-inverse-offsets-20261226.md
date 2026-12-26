# Plasma duration-equality source: exact runner-up offset and unique unit word

Read primary plasma-ai/collatz@356812b5f350b4c518d42897b2b8d17495ff7754 paper/checks/duration_equality.py in full. Its six-step inverse-offset routine maximizes a dyadic offset on named residues, and checks 17 surviving b values of the 3u+23 model. I independently replayed its finite dynamics, candidate filter, and sharpened the inverse recursion to keep the three largest *named words*, not only the single largest value. The original duration-equality proof scope is unchanged.

For endpoint residue 1330 mod 3^7 the exact ordered unit-source top offsets, with inverse gap words in source order, are:
* 34243/2^18, (4,2,4,2,2,4)
* 136243/2^20, (4,2,4,2,2,6)
* 2176243/2^24, (4,2,4,2,2,10).
Without the final unit restriction the top three are 8743/2^16 (4,2,4,2,2,2), 34243/2^18 (4,2,4,2,2,4), 136243/2^20 (4,2,4,2,2,6). Thus **exactly one unit-source word crosses the equality gate offset>3/23**, or exactly two if the source is permitted to be a nonunit. The unit runner-up gap is exactly 729/2^20. This is stronger than the source maximum alone and pins the physical six-gap witness in that named residue.

Proof of exhaustive top-three recursion: for remaining j steps and eligible first gap g, the offset is (1+3a)/2^g from a named suffix offset a. The transform is strictly increasing so at most its three top suffix words are needed. The universal all-gap-one bound a≤(3/2)^(j−1)−1 gives branch upper U=(3^j−2^j)/2^(j−1), then divided by 2^g. Once this upper is strictly below the third largest offset already found, every further branch is dominated. The loop terminates at each unit state since there are infinitely many eligible large gaps and the first three offsets are strictly positive; nonunit intermediate states have no valid continuation. The script checks exact dyadic integer comparisons, retaining names on ties.

Independent replay of the 3u+23 candidate bank reproduces the source counts 172,60,60 and 17 candidates. Among the 16 candidates other than b=11, the exact minimum slack b−23*offset_max−8*2^c is 11455/4096 at b=67,c=2, residue947 (offset5735/4096). This sharpens the source's 1/16-rounded slack. All figures are exact, not simulations of the ordinary 3u+1 map.

```js

function cmp(a,b){let x=(a.n<<BigInt(b.e))-(b.n<<BigInt(a.e));return x<0n?-1:x>0n?1:0}
function inv(a,m){let [r,s,x,y]=[a,m,1n,0n];while(s){let q=r/s;[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}return (x%m+m)%m}
function pow(a,e,m){if(e<0){a=inv(a,m);e=-e}let r=1n;for(;e;e>>=1){if(e&1)r=r*a%m;a=a*a%m}return r}
const memo=new Map();
function top(j,v,unit){if(!j)return [{n:0n,e:0,g:[]}];if(v%3n===0n)return [];let key=[j,v,unit].join();if(memo.has(key))return memo.get(key);let out=[], U={n:3n**BigInt(j)-2n**BigInt(j),e:j-1};for(let g=1;out.length<3||cmp(U,{n:out[2].n<<BigInt(g),e:out[2].e})>=0;g++){let x=(v<<BigInt(g))-1n;if(x%3n)continue;let w=x/3n;if(w%3n===0n && !(j===1&&!unit))continue;for(let a of top(j-1,w%(3n**BigInt(j)),unit)){out.push({n:(1n<<BigInt(a.e))+3n*a.n,e:a.e+g,g:[g,...a.g]})}out.sort((a,b)=>-cmp(a,b));out=out.slice(0,3)}memo.set(key,out);return out}
function inspect(){let M=3n**7n;let rows=[],counts=[0,0,0];for(let b=1n;b<877n;b+=2n){if(b%3n===0n)continue;let u=b,seen=new Set(),dur=0;while(u!==11n&&!seen.has(u)){seen.add(u);u=3n*u+23n;while(!(u&1n)){u/=2n;dur++}}if(u!==11n){counts[0]++;continue}if(seen.size%2){counts[1]++;continue}counts[2]++;let c=dur-5*seen.size/2;let pow2={n:1n<<BigInt(Math.max(c,0)),e:Math.max(-c,0)};let limit={n:23n*(3n**6n-2n**6n),e:6};let E=Math.max(limit.e,pow2.e);if((b<<BigInt(E))>=((limit.n<<BigInt(E-limit.e))+(8n*pow2.n<<BigInt(E-pow2.e))))continue;let v=((b-39n*pow(2n,c,M))*inv(23n,M)%M+M)%M;let a=top(6,v,false)[0];E=Math.max(a.e,pow2.e);let slack=(b<<BigInt(E))-(23n*a.n<<BigInt(E-a.e))-(8n*pow2.n<<BigInt(E-pow2.e));rows.push({b,c,v,a,slack:{n:slack,e:E}})}return {rows,counts,unit:top(6,1330n,true),nonunit:top(6,1330n,false)}}

let r=inspect();
console.log(JSON.stringify(r,(_,v)=>typeof v==="bigint"?String(v):v));
if(r.counts.join()!=="172,60,60"||r.rows.length!==17)throw Error("census");
let min=r.rows.filter(x=>x.b!==11n).reduce((a,b)=>cmp(a.slack,b.slack)<0?a:b);
if(min.b!==67n||min.slack.n!==11455n||min.slack.e!==12)throw Error("slack");
if(!(23n*34243n>3n*2n**18n && 23n*136243n<3n*2n**20n))throw Error("threshold");
```
The exact unit witness is a useful example of retaining the total denominator and named last carry rather than just a scalar maximum. The 3u+23 certificate is not a new unrestricted Collatz proof.
