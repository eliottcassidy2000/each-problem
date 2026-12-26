# Transfer 426 — complete two-comb gap multiset, including endpoint ties

Source final-index4137, [S128c70/THM-1142](https://github.com/eliottcassidy2000/math/commit/7944fd9ba2fc68965a22701f910f9540dfa0298f). The archived affine gap is one oriented pair of tooth edges. Here the entire full-circle multiset is exact, without a sampling or generic-position assumption.

For integers 0<a<b, let g=gcd(a,b), u=a/g, v=b/g, D=14ab/g. A safe component is a component of {t: ||at||,||bt||>1/14}. In units 1/D the complete multiset consists of:
* each integer 14k-u-v, for u+v<14k<13u+v, repeated 2g times;
* 12u, repeated g max(0, floor(13(v-u)/14)-ceil((v-u)/14)+1) times.
No other lengths occur. This gives the exact count, sum, variance, maximum and any moment by finite arithmetic sums. It also distinguishes the physical endpoint tie from the two orientations of a strictly mixed gap.

Proof: a gap with endpoints right edge of an a-tooth i and left edge of a b-tooth j has length ((14(aj-bi)-a-b)/(14ab)). Positivity and strict length <6/(7b) are sufficient: the next a-tooth starts farther than the right endpoint, and the preceding b-tooth ends before the left endpoint. They are also necessary for a genuinely mixed gap not equal to a complete b-good interval. The Diophantine equation aj-bi=gk has g solutions on the circle per k (translation by 1/g), and reflection gives the reversed orientation. These strictly mixed components cannot coincide with each other or with a full b-gap. The other possibility is a full b-good interval, since a full a-gap is too long to fit. The interval ((j+1/14)/b,(j+13/14)/b) fits in an a-good interval precisely when aj mod b lies in [(b-a)/14,13(b-a)/14]. Residues are multiples of g, each appearing g times. Closed comparisons count complete gaps even when endpoints coincide. This proves the formula.

Example: for (377,379), k=181 yields (14*181-756)/(14*377*379)=127/142883, exactly the archived marked component. But the full-circle multiset cannot automatically transfer to an arbitrary core component or to six simultaneous combs. At large b with fixed a the complete b-gaps dominate the histogram, so max/mean can tend to 1, not 2. The actual multi-comb mask must retain the core windows. See [425](https://github.com/eliottcassidy2000/each-problem/commit/e54cb857d9f4d79e65376a98481fe1c3d45057d3).

Exact integer-grid replay (4950 distinct pairs 1<=a<b<=100, 427341 components):
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function calc(a,b){let g=gcd(a,b),D=14*a*b/g,ends=[0,D];for(let v of [a,b]){let h=D/(14*v);for(let j=0;j<v;j++)ends.push((14*j*h+h)%D,(14*j*h+13*h)%D)}ends=[...new Set(ends)].sort((a,b)=>a-b);let runs=[];for(let i=0;i<ends.length-1;i++){let l=ends[i],r=ends[i+1],x=l+r;if([a,b].every(v=>{let z=(x*v)%(2*D);return z*14>2*D&&z*14<26*D})){if(runs.length&&runs.at(-1)[1]===l)runs.at(-1)[1]=r;else runs.push([l,r])}}
let actual=runs.map(([l,r])=>r-l).sort((a,b)=>a-b);
let predicted=[];for(let k=Math.floor((a+b)/(14*g))+1;14*g*k<13*a+b;k++)for(let i=0;i<2*g;i++)predicted.push(14*k-(a+b)/g);
let t=Math.max(0,Math.floor(13*(b-a)/(14*g))-Math.ceil((b-a)/(14*g))+1);for(let i=0;i<g*t;i++)predicted.push(12*a/g);
predicted.sort((a,b)=>a-b);if(JSON.stringify(actual)!==JSON.stringify(predicted))throw Error(JSON.stringify({a,b,actual,predicted}));return actual.length}
let n=0,m=0;for(let b=2;b<=100;b++)for(let a=1;a<b;a++){m+=calc(a,b);n++}console.log(n,m)
```
