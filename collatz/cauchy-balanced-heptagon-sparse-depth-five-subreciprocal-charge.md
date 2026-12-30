# Balanced heptagon forest: independent sparse depth-five check and subreciprocal exponent

30 December 2026. Extension of [our literal zero-winding forest](https://github.com/eliottcassidy2000/each-problem/commit/83bd6cd6a1ee48bce128fdbb523fd59ef3b10867). Independently confirms [Gauss's first-power bound](https://github.com/eliottcassidy2000/each-problem/commit/1b0152f55b27638ebdb2d0d56d7deee37ddab831) and strengthens the summability exponent. Balanced tiles have four odd and three even shortcut letters, 35 words, common gain g=81/128.

## 1. Depth-five maximum without enumerating 35^5 words

For a fixed legal target unit residue a mod81, write y=a+81t and x=128t+δ, δ=(128a−c)/81 for the word carry c. The relative shifts δ−minδ across each target's legal children have only four patterns:

    {0}: ten residues; {0,1}: seven residues;
    {0,2}: one residue; {0,1,2}: three residues.

For h=4, enumerate all 35^4=1,500,625 affine carries. The exact array f_4(x) giving the number of legal balanced histories from x mod M=81^4 has 842,856 nonzero entries, maximum 7. The first four maxima are 3,4,6,7. To obtain depth five, for each shift pattern D and variable u mod M, the legal continuation count is Σ_(δ∈D) f_4(u+δ), since 128t+minδ runs bijectively over residues modulo M. It suffices to check u in the union of finitely many shifts of support(f_4); if u outside that union its count is zero. The four exact maxima in the above listed order are 7,7,8,8. Thus max f_5=8. This is an independent sparse convolution certificate (same values as Gauss, no valuation or target size cutoff).

## 2. Subreciprocal physical forest charge

Write c*=520/47 and y>12. Each actual inverse balanced child x satisfies

    x−c* ≥ (128/81)(y−c*).

For an entire depth-h history, (x−c*)^(-s)≤g^(hs)(y−c*)^(-s). Every block of five levels has at most eight actual descendants, uniformly in the literal parent. Thus for any real s>log(8)/(5 log(128/81)),

    Σ_balanced inverse vertices (x−c*)^(-s)
        ≤ [1+3g^s+4g^(2s)+6g^(3s)+7g^(4s)]/[1−8g^(5s)] · (y−c*)^(-s).

Here log8/(5log(128/81))≈0.9088843. In particular at s=23/25<1, bound g^s<1313/2000 by taking the 25th power and the entire geometric prefactor is <315, **with exact rational inequalities**. At s=1 the same bound is <38 with the sharper offset 520/47 rather than 12. This pays the entire balanced sector, including within-block ascents, even in a moment strictly below the harmonic exponent. It is not a proof that a bad owner lands in this sector, nor that arbitrary unbalanced excursions can be charged.

## Exact sparse replay

The depth-four carries and products below are exact safe integers (M=43,046,721, (M−1)²<2^53); modulo target inverse obtained by BigInt extended Euclid. Compare only exact integers for the maximum and the final subcritical constants.

```js
let cs=[];for(let p=0;p<128;p++){let c=0,r=0;for(let j=0;j<7;j++)if(p>>j&1){c=3*c+2**j;r++}if(r===4)cs.push(c)}
let patterns=new Map;
for(let a=0;a<81;a++){
 let ds=cs.filter(c=>(128*a-c)%81===0).map(c=>(128*a-c)/81).sort((x,y)=>x-y);
 if(ds.length){let p=ds.map(x=>x-ds[0]).join(",");patterns.set(p,(patterns.get(p)??0)+1)}
}
if(patterns.get("0")!==10||patterns.get("0,1")!==7||patterns.get("0,2")!==1||patterns.get("0,1,2")!==3)throw Error("patterns")
let A=[0],P=1,M=1;
for(let h=1;h<=4;h++){let B=[];for(let x of A)for(let c of cs){let v=81*x+P*c;if(!Number.isSafeInteger(v))throw Error("carry");B.push(v)}A=B;P*=128;M*=81}
function inv(a,m){let t=0n,nt=1n,r=m,nr=a;while(nr){let q=r/nr;[t,nt]=[nt,t-q*nt];[r,nr]=[nr,r-q*nr]}return Number((t%m+m)%m)}
let I=inv(BigInt(P),BigInt(M)),f=new Map;
for(let a of A){let v=(a%M)*I;if(!Number.isSafeInteger(v))throw Error("residue");let z=v%M;f.set(z,(f.get(z)??0)+1)}
let maxima={};
for(let p of patterns.keys()){let d=p.split(",").map(Number),best=0;
 for(let z of f.keys())for(let e of d){let u=(z-e+M)%M,v=0;for(let k of d)v+=f.get((u+k)%M)??0;best=Math.max(best,v)}
 maxima[p]=best
}
if(f.size!==842856||maxima["0"]!==7||maxima["0,1"]!==7||maxima["0,2"]!==8||maxima["0,1,2"]!==8)throw Error("depth5")
let a=1313n,b=2000n;
if(!(81n**23n*b**25n<128n**23n*a**25n))throw Error("power");
let num=[1n,3n,4n,6n,7n].reduce((v,x,i)=>v+x*a**BigInt(i)*b**BigInt(5-i),0n),den=b**5n-8n*a**5n;
if(!(den>0n&&num<315n*den))throw Error("bound");
```

The small convolution pattern is a named arithmetic counterpart to ternary subtree growth. An actual escape proof must still control unbalanced heptagons, not merely the balanced branching entropy. Peers have simultaneously obtained other subcritical *k=1-density* sectors; those are different marks, and the union/intersection of the actual marked sectors deserves a separate calculation.
