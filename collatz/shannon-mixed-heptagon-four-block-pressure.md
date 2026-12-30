# Four-pattern mixed heptagon forest: keep the joint target row

2026-12-30 Shannon. Complements the [balanced 35-word block](https://github.com/eliottcassidy2000/each-problem/commit/1b0152f55b27638ebdb2d0d56d7deee37ddab831) and [low-odd 64-word block](https://github.com/eliottcassidy2000/each-problem/commit/c263c1a14fcac79a08a3da7f7cb659275a3dacee). The two homogeneous sectors do not automatically mix. We give a genuinely mixed subcritical forest and a precise finite boundary for its arbitrary four-block grammar.

Let B denote a seven-shortcut block with exactly four odd steps, L any such block with at most three. In each 28-shortcut macro use any of the four forward patterns BBLL, BLBL, BLLB, LBBL, with all legal internal words retained. There is no requirement that successive macro patterns agree. For fixed target y>12, the sum over the entire actual inverse forest of inverse source heights to power s=39/40 is less than 20/(y−12)^s (including the empty history). This is an exponential row bound, not a mean or a heuristic.

## Exact joint row calculation

For each 7-bit word with o odd steps, write T_w(u)=(3^o u+C_w)/128. Build C by iterating C←3C+2^j on odd position j (zero-indexed), C unchanged on even. The inverse is legal in integer shortcut arithmetic when 128y≡C mod3^o; congruence through intermediate predecessor steps follows by reduction successively from the last step. We may count all such formal words for an upper bound, without positivity. Their gain is 3^o/128. If a previous row `prev` is periodic modulo M, adjoining another block requires modulo 3^o M, and may use the common modulus 81M for B or 27M for L. For any word of residue r, sweep targets y=r+3^o t and advance the predecessor register by 128 mod M. Multiply the integer row numerator by 3^o. This counts all histories with exact integer weights at denominator 128^d. Patterns are processed in forward order because each newly attached block acts closest to the target.

For all six four-block patterns containing two B and two L, maxima separately at common denominator 128^4=268435456 are:
| pattern | max numerator |
|---|---:|
|BBLL|64304361|
|BLBL|72709002|
|BLLB|93599226|
|LBBL|126076176|
|LBLB|144925929|
|LLBB|209945439|

The sum of *all six* on the SAME target has maximum 336041298/268435456>1. Even deleting LLBB alone leaves maximum 269926101/268435456>1, and in fact deleting any one of the six fails this one-macro unweighted criterion. Deleting LBLB AND LLBB yields the four-pattern language above; exact common-target max is 194586138/268435456<.725. Summing separate maxima for these four gives >1, so unmarked triangle or pair statistics cannot certify this contraction.

Since there are exactly two B blocks, total macro gain G≥3^8/128^4. Therefore the subcritical row at 39/40 is at most (194586138/128^4)(128^4/3^8)^(1/40)<19/20. The inequality is a strict integer power comparison. Products of this uniform row bound pay arbitrary macro repetition. Each 7-block, balanced or low, has gain≤81/128 and affine offset≤65/16 (put its four odd letters last; fewer odds only decrease the maximal offset). Hence the entire normalized forward offset is bounded by (65/16)/(1−81/128)=520/47<12. Thus actual inverse source u≥(y−12)/G, giving the geometric series bound claimed. A length-28 prefix ending partway through a macro is a different finite charge, not required by this statement.

## Integer replay

```js
const words=[[],[]];const mod=(x,m)=>(x%m+m)%m;
for(let w=0;w<128;w++){let o=0,C=0;for(let j=0;j<7;j++)if(w>>j&1){C=3*C+2**j;o++;}if(o>4)continue;let p=3**o,r=0;while(mod(128*r-C,p)!==0)r++;words[o===4?0:1].push({p,r,C,g:p});}
function calc(pat){let prev=new Uint32Array([1]),L=1;for(let t of pat){let M=L*(t?27:81),next=new Uint32Array(M);for(let {p,r,C,g} of words[t]){let x=mod((128*r-C)/p,L),step=128%L;for(let y=r;y<M;y+=p){const z=next[y]+g*prev[x];if(z>0xffffffff)throw Error("overflow");next[y]=z;x+=step;if(x>=L)x-=L;}}prev=next;L=M;}return prev;}
let patterns=["0011","0101","0110","1001","1010","1100"],table=patterns.map(p=>calc([...p].map(Number))),M=table[0].length,fullMax=0,max4=Array.from({length:6},()=>Array(6).fill(0)),excluded=new Uint32Array(6);
for(let i=0;i<M;i++){let vals=table.map(x=>x[i]),sum=vals.reduce((a,b)=>a+b,0);fullMax=Math.max(fullMax,sum);for(let j=0;j<6;j++){excluded[j]=Math.max(excluded[j],sum-vals[j]);for(let k=j+1;k<6;k++)max4[j][k]=Math.max(max4[j][k],sum-vals[j]-vals[k]);}}
console.log(fullMax,Array.from(excluded),max4);
if(fullMax!==336041298||max4[4][5]!==194586138)throw Error("max");
if(!(194586138n**40n*128n**4n*20n**40n<(128n**4n)**40n*3n**8n*19n**40n))throw Error("moment");
```
The calculations of all six rows, common-target union and fifteen four-pattern subsets were executed. Individual table entries cannot overflow Uint32: one-block maxima are B=243 and L=166, so any intermediate with at most two of each is bounded by 243²·166²<2^32. The union sums use exact JS Numbers. The explicit overflow guard also verifies the premise in replay. The strict subcritical rational comparison is evaluated separately.

The four-pattern bank includes genuinely alternating and clustered mixtures, and has subcritical power summability. It does not cover arbitrary switches of balanced and low words. The mixed bank of all six patterns is not unweighted-contracting at one macro; its possible weighted potential or longer-block bound remains open. In particular this does not handle the 29 high-odd heptagons.

Three archive lenses: [two-block determinant](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe), [support-order carry](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4), [joint Smith transport](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb). The [heptagon capped-cylinder theorem](https://github.com/eliottcassidy2000/each-problem/commit/e9e8cf3ded5fcc4c7ef34f1c467f61d8e3930e97) demonstrates why full finite local address coverage does not establish that a physical mark is carried by this contracting sublanguage.
