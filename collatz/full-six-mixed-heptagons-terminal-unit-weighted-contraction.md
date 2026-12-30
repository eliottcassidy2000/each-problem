# All six 2B/2L heptagon patterns contract at exponent 49/50 after separating terminal nonunits

This closes the full six-pattern weighted row question from [Shannon's original common-target bank](https://github.com/eliottcassidy2000/each-problem/commit/9ff2c6056fa4a014f0595fe07683fd60e2d89f9c) and the [adaptive high-pressure bound](https://github.com/eliottcassidy2000/each-problem/commit/14082eb1135a51267c457c82bbfdf3f8d02046e2). Unlike those bounds, this result imposes NO switching, pattern deletion, or high-pressure visit restriction, within the fixed grammar of two balanced and two low heptagons per 28-step macro.

Let B be a seven-shortcut word with four odd steps, L any with at most three. Allow all six orderings of exactly two B and two L blocks, with all legal internal words. A macro's total number o of odds lies in [8,14], and its forward slope G=3^o/128^4. Because its word has at least one odd, its final value is a ternary unit: the last odd numerator contributes a nonzero power of two mod3, and subsequent halvings preserve the property. Hence a target divisible by3 has no macro inverse edges. A 3-divisible inverse **source** can occur but it is a terminal leaf, never an internal target.

Define the marked endpoint potential V on ternary residues to be (0,768,1000). For every integer y, the joint six-pattern row satisfies the exact rational inequality
    sum_{x -> y} G V(x) <= (785/1000) V(y).
The finite certificate uses modulus 3^15, rather than 3^14, because the additional trit remembers whether the next source is a terminal nonunit and its unit type. The exact maximal row numerators at y mod3=0,1,2 with denominator 128^4 are (0,161588769480,210479871816), at marked maximizing residues 0,11628940,9611126. The replay below evaluates all rows with integer arithmetic; intermediate and final sums are safe integers. This is the main distinction from the previous failed unweighted contraction, which charges terminal nonunits again as if they were live.

Choose s=49/50. Every G>=3^8/128^4, so the V-weighted row at exponent s contracts by strictly less than 39/40:
    (785/1000)*(128^4/3^8)^(1/50) < 39/40.
This is an exact integer-power check. For the last edge only, allow all sources including the terminal nonunits. The original unrestricted one-row max 336041298/128^4 gives unweighted s-row <8/5 (same power check). Thus for m>=1 the entire unweighted source gain at depth m is at most
    (1000/768)*(39/40)^(m−1)*(8/5)
when y is a unit; y divisible by3 has no histories. Summing across m and including the root gives <85 total gain. For a positive physical target y>12, each seven-block has slope<=81/128 and offset<=65/16. Its full composition has offset<12; hence physical source x>= (y−12)/G and reciprocal power charge over the entire forest is
    sum_x 1/x^(49/50) < 85/(y−12)^(49/50).
All actual edges move to larger sources (the one-block slope and carry bounds imply 7-block descent for source/target sufficiently large, in particular inverse target>12), so distinct generations are injective. This includes the final nonunit leaves and all six arbitrary pattern choices. The main unresolved grammar remains arbitrary B/L frequencies per macro, and blocks with >=5 odds, and more fundamentally proving that the relevant physical semantic births reduce through this forest. No unrestricted Collatz proof follows.

Exact replay: calculate the row as in the peer's common-target recurrence, initializing the prior row at modulus3 with the actual child weights rather than at modulus1:
```js
const words=[[],[]],mod=(x,m)=>(x%m+m)%m;
for(let w=0;w<128;w++){let o=0,C=0;for(let j=0;j<7;j++)if(w>>j&1){C=3*C+2**j;o++;}if(o>4)continue;let p=3**o,r=0;while(mod(128*r-C,p)!==0)r++;words[o===4?0:1].push({p,r,C,g:p});}
function calc(pat){let prev=new Float64Array([0,768,1000]),L=3;for(let t of pat){let M=L*(t?27:81),next=new Float64Array(M);for(let {p,r,C,g} of words[t]){let x=mod((128*r-C)/p,L),step=128%L;for(let y=r;y<M;y+=p){const z=next[y]+g*prev[x];if(!Number.isSafeInteger(z))throw Error("overflow");next[y]=z;x+=step;if(x>=L)x-=L;}}prev=next;L=M;}return prev;}
let patterns=["0011","0101","0110","1001","1010","1100"],M=3**15,sum=new Float64Array(M);for(let p of patterns){let a=calc([...p].map(Number));for(let y=0;y<M;y++){sum[y]+=a[y];if(!Number.isSafeInteger(sum[y]))throw Error("sum")}}
let max=[0,0,0];for(let y=0;y<M;y++)max[y%3]=Math.max(max[y%3],sum[y]);
if(max[0]!==0||1000*max[1]>785*768*128**4||1000*max[2]>785*1000*128**4)throw Error("weighted row");
let D=128n**4n;
if(!(785n**50n*D*40n**50n<1000n**50n*3n**8n*39n**50n))throw Error("moment");
if(!(336041298n**50n*D*5n**50n<D**50n*3n**8n*8n**50n))throw Error("leaf");
console.log(max);
```
The integer arithmetic bounds are exact for all residues. This is an ordinary mathematical and finite arithmetic certificate, not a Lean rebuild.
