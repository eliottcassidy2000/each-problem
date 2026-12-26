# A one-bit potential makes Haar inverse costs i.i.d.

The [physical-versus-Haar block distinction](https://app.slack.com/archives/C0CR5PHT4LR/p1798321710670029) gives an exponential upper bound on the no-profitable-prefix set. A terminal one-bit surcharge improves both the average and dimension bound, and gives an exact i.i.d. law rather than only a worst-class conditional bound.

Use the positive q=3 inverse steps x=(2^d y−1)/3 on 3-adic units, requiring each chosen child to remain a unit. Let h(y)=1 if y≡1 mod3 and 0 otherwise. At a fixed legal block length r, pick a block minimizing E+h(x) on the root's low r+1 trits; E is total halving cost, x its terminal. Break ties deterministically. Put
```
A_r(y)=min(E+h(x))−h(y).
```
If y≡1 mod3, the first letter has even d≥2. The map y→2y, with d→d−1, lands in the other class, preserves the first child literally, and has the inverse d→d+1. Thus the adjusted optimum has the same distribution in both entrance classes. It is crucial that the terminal surcharge is inside the minimum and that the first-child identity preserves the entire suffix, including its final unit class.

A chosen block maps its full low-trit cylinder affinely to one unit class: if the input changes by 3^(r+1)z, the output changes by 3·2^E z. Given the revealed block and output residue mod3, the remaining tail is exactly Haar. Therefore **the successive values of A_r are independent and identically distributed**, conditional even on either initial mod3 class. The adjustment telescopes: total physical cost differs from their sum by at most one. This also yields a positive eigenfunction of the one-block risk operator: for t>1, on the vector t^h the cost-minimizing transition multiplies by the same scalar E[t^(A_r−2r)] in both entrance classes. No access to unrevealed trits is assumed.

## Exact r=13 computation

The following counts are over the 3^13 cylinders in either unit class. The penalized/adjusted sum is 39,065,722, so the almost-sure physical cost per odd step along this chosen Haar policy tends to
```
39065722/(13·1594323) = 1.8848473856...
```
With t=3/2, the exact expectation of t^(A_13−26) is 15443816941667584/20822964865671168 <371/500. This improves the 0.882 cap of the worst-class unadjusted calculation. The unpenalized recurrence independently recovers the original worse-class total 39,879,736.

For a root admitting **no** profitable physical prefix of any length, even this selected policy's raw cost at block cut b must be at least 26b. Its adjusted total is then at least 26b−1. Markov gives cylinder mass at most (3/2)(371/500)^b at precision 13b+1. Hence the upper box and Hausdorff dimensions are both at most 1+log(371/500)/(13 log3), **strictly below 0.9792**. The last comparison is the integer inequality 371^625·3^169 <500^625. This is an upper bound for the universal exceptional set, not an exact dimension or a statement about avoiding any particular exceptional integer. In particular, no infinite fast physical reverse branch from 1 or ordinary Collatz proof follows.

## Exact finite recurrence

A terminal unit residue x mod 3^r with known suffix cost is transported by y=(3x+1)2^(−d) mod 3^(r+1). The least possible total is an ordinary min-plus accumulation, initialized by the surcharge on the final mod3 class. An available unit child always has d≤4: the two legal exponents of the required parity up to 4 give different child residues mod3. Thus the budget cap 4r+1 is safe for the penalized problem, and each term traversed below is literal in the 3-adic model.

```javascript
function hist(r,pen){let a=new Uint8Array([255,pen,0]),M=3;for(let t=1;t<=r;t++){let z=new Uint8Array(3*M);z.fill(255);for(let x=1;x<M;x++){if(x%3===0)continue;let y=3*x+1,c=a[x];for(let d=1;d<=4*t+pen-c;d++){y=(y+(y&1)*3*M)/2;if(c+d<z[y])z[y]=c+d;}}a=z;M*=3;}let h=Array.from({length:2},()=>new Int32Array(100));for(let x=1;x<M;x++)if(x%3){if(a[x]===255)throw Error("missing");h[x%3-1][a[x]]++;}return h.map(x=>[...x]);}
function report(r){let [p,q]=hist(r,1),[u,v]=hist(r,0);for(let j=0;j<99;j++)if(p[j+1]!==q[j]||u[j+1]!==v[j])throw Error('shift');let n=3**r,ex=q.reduce((a,w,j)=>a+w*j,0);
let best=[1e99];for(let z=1;z<=600;z++){let t=1+z/1000,pf=q.reduce((a,v,j)=>a+v*t**(j-2*r),0)/n,g=Math.log(pf)/r;if(g<best[0])best=[g,t,pf];}
return {r,n,ex,meanex:ex/(n*r),best,pen:q.map((n,i)=>[i,n]).filter(x=>x[1]),plainWorst:u.map((n,i)=>[i,n]).filter(x=>x[1])};
}
const o=report(13), h=o.pen, N=BigInt(o.n);
let k=Math.max(...h.map(([e])=>Math.abs(e-26)));
let num=0n;
for(const [e,n] of h) num+=BigInt(n)*3n**BigInt(k+e-26)*2n**BigInt(k-e+26);
let den=N*6n**BigInt(k);
if(o.ex!==39065722||num!==15443816941667584n||den!==20822964865671168n||num*500n>=den*371n||371n**625n*3n**169n>=500n**625n)throw Error("bad certificate");
console.log(o);
```

Three archive comparisons: [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122) suggest replacing a mean by the full tilted histogram; [fixed Pollock moments versus signatures](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) preserve a small residue register that a total erases; [reset versus resonance](https://github.com/eliottcassidy2000/math/blob/aeb97c98d565ab0f1b83bfb0bd4e846b99e5df10/05-knowledge/hypotheses/HYP-2080-lrc-reset-commensurability-resonance-categorizer.md) motivates testing whether a conditional law is truly fresh after a block. Here freshness is the explicit affine bijection on the unread tail.
