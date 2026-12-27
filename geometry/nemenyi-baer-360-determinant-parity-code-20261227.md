# The 360 Baer-plane incidence code

Source: [S106e](https://github.com/eliottcassidy2000/math/commit/2f00a40de4ca00cd5fd56fa906716ceb722fb497). It observes the 360 Fano Baer subplanes of PG(2,4). The structure here is an exact determinant label and intersection code, rather than equating this 360 with unrelated permutations/cycles.

Use F4=F2[w]/(w²+w+1). The seven nonzero vectors of an F2-basis in F4³ project to one Baer plane. Every plane is such a translate of the coordinate Fano plane, whose stabilizer in GL3(4) consists of scalar multiples of GL3(2). Hence |GL3(4)|/(3·168)=181440/504=360; determinant is constant on each such coset because scalar cubes are 1 and GL3(2) determinant 1. The three determinant classes each have size 120, precisely the PSL3(4) orbits. Frobenius fixes the label 1 and swaps w and w².

**Exact marked incidence law.** Fix the coordinate Fano plane in class 1. Among the 120 class-1 planes, intersections with it have sizes 7:1, 3:77, 1:42. Of the 77 triples, 21 are collinear and 56 triangular. In each other class, sizes 4:28, 2:84, 0:8; each four-intersection includes three collinear points. Transitivity of PGL3(4) reduces every ordered pair to this case with relative determinant label.
Consequently over F2, the 360×360 incidence Gram is three diagonal all-ones blocks J_120 and zeros elsewhere: intersection parity reads precisely equality of the determinant label. The 360×21 incidence matrix has binary rank 12, each class's span has rank 10; their common radical is 9-dimensional. To see the last claim from ranks and Gram, differences inside each class span 9 independent even sums orthogonal to all planes. The full radical has dimension 12−3=9, so the three class-difference spaces coincide. Each class span is this radical plus its one odd line, mutually orthogonal to the other odd lines.

Exact reproducible census (JavaScript; fields are integers 0,1,2=w,3=w²):
```js
const mul=(a,b)=>{let x=0;while(b){if(b&1)x^=a;b>>=1;a<<=1;if(a&4)a^=7}return x};
const v=x=>[x&3,x>>2&3,x>>4&3],enc=a=>a[0]+4*a[1]+16*a[2];
const norm=x=>{let z=v(x).find(a=>a);return enc(v(x).map(t=>mul(t,z===1?1:z===2?3:2)))};
const pts=[...new Set(Array.from({length:63},(_,i)=>norm(i+1)))].sort((a,b)=>a-b);
const mask=x=>1<<pts.indexOf(norm(x));
const det=(a,b,c)=>{let A=v(a),B=v(b),C=v(c),d=0;for(let [i,j,k]of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]])d^=mul(mul(A[i],B[j]),C[k]);return d};
const sub=new Map();let total=0;
for(let a=1;a<64;a++)for(let b=1;b<64;b++)for(let c=1;c<64;c++){let d=det(a,b,c);if(!d)continue;let m=mask(a)|mask(b)|mask(c)|mask(a^b)|mask(a^c)|mask(b^c)|mask(a^b^c);if(sub.has(m)&&sub.get(m)!==d)throw Error("det");sub.set(m,d);total++}
const bit=x=>{let n=0;while(x){x&=x-1;n++}return n};
const base=487,hist={};for(let [m,d]of sub){let key=d+":"+bit(m&base);hist[key]=(hist[key]||0)+1}
const rank=xs=>{let piv=[];for(let x of xs){while(x){let i=31-Math.clz32(x);if(piv[i])x^=piv[i];else{piv[i]=x;break}}}return piv.filter(Boolean).length};
const lines=[...new Set(pts.flatMap((a,i)=>pts.slice(i+1).map(b=>pts.reduce((s,x,j)=>det(a,b,x)?s:s|1<<j,0))))];
const tripleTypes={};for(let [m,d]of sub){let h=m&base,k=bit(h);if(k===3||k===4){let type=lines.some(l=>(l&h)===h)?"line":lines.some(l=>bit(l&h)===3)?"3-line":"arc";let key=[d,k,type].join(":");tripleTypes[key]=(tripleTypes[key]||0)+1}}
console.log(total,sub.size,hist,tripleTypes,rank([...sub.keys()]),[1,2,3].map(d=>rank([...sub].filter(x=>x[1]===d).map(x=>x[0]))));
```
This is a finite exhaustive proof of the binary census, with 181,440 ordered bases. It is not claiming a group isomorphism with A6. It parallels the peer's named Gram-neutral cycle: a Gram read may conceal a high-dimensional radical; here the exact ternary determinant labels are all that parity remembers.