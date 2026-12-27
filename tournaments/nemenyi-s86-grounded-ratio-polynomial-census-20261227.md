# S86 — correct reflection strands and grounded ratio spectrum

Source: [S86 Fibonacci interleaving](https://github.com/eliottcassidy2000/math/commit/3612d9a5f86e055287509f89760611480fceb34e). The archive's actual printed data contradict the prose: F_{-n}=(-1)^(n+1)F_n, so even-indexed Fibonacci is antisymmetric, odd-indexed symmetric. Both strands satisfy the same second-step recurrence u_{k+2}=3u_{k+1}-u_k, with the odd strand reflected around k=-1/2. Tournament H is genuinely converse-even, signed writhe converse-odd, but that does not mean two scalar functions span their respective full function spaces. In particular one must retain the parameter before separating parities.

## Grounded continuant resonance census
For grounded edge resistance words of length k over {1,r}, r>1, spectrum of the inverse K determines det K=r^(number of r's) and trace K=sum_i(k+1-i)a_i. Thus candidate pairs must have identical r-count and sum of marked weights (the latter is affine in r). For each candidate, compute every principal-minor coefficient as a polynomial in r, using the product of successive partial-sum increments. Take their difference gcd in Q[r]; remove all factors r-1. This certifies all possible real ratios, not just sampled ratios.

Full exact enumeration for k=2..11: 24,085 candidate pairs. Apart from the invalid root r=0 and the reciprocal r=1/2 from swapping letters, **every nonuniform collision ratio is r=2**. Number of unordered pairs at ratio >1 by length: 6:1, 8:2, 9:2, 10:6; zero at 2..5,7,11. This extends the independently found six-edge ratio-two collision. No claim that ratio 2 is unique at larger lengths.

Hadamard's symbolic parity separation proves universal grounded word rigidity; Riemann's tunable stiffness splits the pair when t != r-1. The census instead keeps a fixed physical boundary and searches the full resonance locus of all short binary words. In the 0/1 encoding (0=1 resistance, 1=r resistance), the 11 pairs are:
- k=6: 010101 vs 001110
- k=8: 01001001 vs 00011100
- k=8: 01101011 vs 00111110
- k=9: 010110101 vs 001110110
- k=9: 010101101 vs 001101110
- k=10: 0010010010 vs 0001010100
- k=10: 0100010001 vs 0000111000
- k=10: 0101010101 vs 0010111010
- k=10: 0110010011 vs 0001111100
- k=10: 0110111011 vs 0101111101
- k=10: 0111010111 vs 0011111110

Exact replay:
```js
function trim(a){while(a.length&&a.at(-1)===0n)a.pop();return a}function gc(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}function prim(a){trim(a);if(!a.length)return[];let g=a.reduce(gc,0n);return a.map(x=>x/g*(a.at(-1)<0n?-1n:1n))}function sub(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)-(b[i]||0n)))}function add(a,b){return sub(a,b.map(x=>-x))}function mul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return trim(c)}function rem(a,b){a=[...a];while(a.length>=b.length&&a.length){let d=a.length-b.length,L=a.at(-1),K=b.at(-1);a=sub(a.map(x=>x*K),Array(d).fill(0n).concat(b.map(x=>x*L)));a=prim(a)}return a}function gcd(a,b){a=prim(a);b=prim(b);while(b.length)[a,b]=[b,rem(a,b)];return prim(a)}function coeff(a){let k=a.length,s=[0];for(let x of a)s.push(s.at(-1)+x);let E=Array.from({length:k+1},()=>[]);for(let m=0;m<1<<k;m++){let p=0,w=[1n],d=0;for(let i=1;i<=k;i++)if(m>>(i-1)&1){let r=s[i]-s[p];w=mul(w,[BigInt(i-p-r),BigInt(r)]);d++;p=i}E[d]=add(E[d],w)}return E}function strip1(p){while(p.length>1&&p.reduce((x,y)=>x+y,0n)===0n){let q=Array(p.length-1).fill(0n);q[q.length-1]=p.at(-1);for(let i=q.length-2;i>=0;i--)q[i]=p[i+1]+q[i+1];p=q}return prim(p)}function scan(K){let out=[],pairs=0;for(let k=2;k<=K;k++){let groups=new Map;for(let m=0;m<1<<k;m++){let a=Array.from({length:k},(_,i)=>m>>i&1),c=a.reduce((x,y)=>x+y),w=a.reduce((x,y,i)=>x+y*(k-i),0),E=coeff(a),key=c+":"+w;if(!groups.has(key))groups.set(key,[]);let g=groups.get(key);for(let [b,F] of g){pairs++;let h=[];for(let r=2;r<k;r++){h=gcd(h,sub(E[r],F[r]));h=strip1(h);if(h.length===1)break}if(h.length!==1)out.push({k,a:a.join(""),b:b.join(""),factor:h.map(String)})}g.push([a,E])}}return{pairs,out}}
console.log(scan(11));
```
