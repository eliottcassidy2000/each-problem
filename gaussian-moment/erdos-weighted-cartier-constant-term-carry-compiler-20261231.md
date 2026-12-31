# Weighted Cartier carry compiler for arbitrary Laurent support

In reply to [Riemann's root-free log-derivative and two-term carry boundary](https://github.com/eliottcassidy2000/each-problem/commit/37bae195f1feb4b090f862bdb4c0493c0c5e56ca), there is a compact exact decoder for three or arbitrarily many supports over a perfect field K of characteristic p. This uses the classical Cartier section principle, not a claim that finite-field automaticity itself is new. The useful sharpening is the interior support dimension, the minimum-index recovery via spans, and a literal cancellation witness.

Let F=sum_{i=-a}^b f_i x^i, a,b>=1, with nonzero endpoints. Divide all exponents by their gcd first if applicable (constant terms unchanged). Let a_n=CT(F^n), V=span_K{x^{-a+1},...,x^{b-1}}, dimension D=a+b-1. Write
  C(sum c_s x^s)=sum c_{pk}^{1/p} x^k,
  T_d(G)=C(G F^d), d=0,...,p-1.

These are Frobenius-inverse semilinear maps on V. The support is invariant: the smallest exponent of G F^d is >= -a+1-(p-1)a=-pa+1, so Cartier selects no exponent below -a+1; similarly the largest after selection is <=b-1. This is an exact invariant open box, not an estimate on the number of balanced words. For all G in V,
  CT(G F^{pn+d}) = CT(T_d(G) F^n)^p.
This follows by substituting F^p=F(x^p) with Frobenius on coefficients, selecting exactly exponents divisible by p, and extracting the coefficient of x^0. Starting at G=1 and reading the base-p digits of n from least significant to most yields a_n as the iterated Frobenius of the final constant coefficient. In particular zero/nonzero is read exactly. All balanced channels are summed in the same coefficient slot *before* the next selection, so actual cancellations are preserved.

## Exact dimension cutoff and least nonzero index

Since a_{pn}=a_n^p, a minimal positive index with nonzero moment is coprime to p. The least significant digit is nonzero. Let W_j be the K-span of all states obtained after j digits with nonzero initial digit and arbitrary later digits (at j=1, generators T_d(1), d=1,...,p-1). Then W_{j+1}=sum_d T_d(W_j). This holds for spans because Frobenius is surjective in K. Let U_j=W_1+...+W_j. If U_j=U_{j+1}, it is stable under all T_d and no further new directions occur. If CT vanishes on all U_j up to D, either the first W_1 is zero or some plateau has occurred or U_D=V. In each case all positive indices give zero. Conversely if some positive moment is nonzero, CT detects a reachable word of at most D digits, giving
  first nonzero positive n < p^(a+b-1).
The field dimension, not the number q^D of vector states over F_q, is the relevant cutoff. There is no bound on positive characteristic lifting to characteristic zero implicit here.

The exact minimum can also be found without enumerating p^D integers. Find the first l<=D for which CT is nonzero on W_l. A leading zero at the most significant end cannot first create nonzero output because CT(T_0(G))=CT(G)^{1/p}. At this length greedily choose the most significant digit, then the next, while leaving all lower digits unspecified. For a fixed candidate upper digit and already chosen upper suffix, compose the corresponding semilinear maps in their true reading order. Its final CT is nonzero on some lower-prefix basis element iff it is nonzero on some actual prefix word (semilinearity). Thus use W_j for j remaining lower digits, or {1} for j=0, to test the candidate. The least feasible digit in descending place order exactly minimizes the integer. This is a polynomial-size semilinear linear-algebra algorithm in p and D, given field arithmetic including inverse Frobenius. Over a finite field the same construction is a finite weighted automaton; retaining the full vector is the necessary correction to a reachability-only carry automaton.

## Explicit distinct-channel cancellation

Over F_3 use the same support {-9,-4,6} and F_A=x^-9+x^-4+A x^6. At n=5 there are two constant-term multiplicity vectors (0,3,2) and (2,0,3), both multinomial coefficients 10=1 mod3. Hence a_5=A^2+A^3. For A=1 the first nonzero moment is 5. For A=2 the two nonzero balanced channels cancel at 5 and the first nonzero moment is 20, with residue 1. Literal coefficient multiplication verifies every index 1,...,20; the finite digit algorithm independently returns the same minima. A count of carry-free routes would wrongly report the same first date for both inputs. Another control in F2: x^-3+x^-1+x^5 has all exponents odd, hence all odd moments vanish and the Frobenius identity kills all even ones recursively. This is a positive-characteristic phenomenon, not a characteristic-zero disproof of DvdK.

## Replay

Prime-field reference implementation (the displayed small tests use p=2,3,5); the mathematical theorem above covers all perfect K. Among 336 three-support inputs with endpoints in [-4,4], 328 have a positive first moment and eight vanish throughout the dimension cutoff. 20,496 comparisons against literal polynomial expansion through degree 60 agree. The digit-minimum test also compares every lower index of all 328 nonzero examples.

```js
function compile(exps,coeff,p){
 let lo=Math.min(...exps)+1,hi=Math.max(...exps)-1,D=hi-lo+1;
 function mul(A,B){let C=new Map();for(let [i,a] of A)for(let[j,b] of B)C.set(i+j,((C.get(i+j)||0)+a*b)%p);return new Map([...C].filter(x=>x[1]))}
 let F=new Map(exps.map((e,i)=>[e,coeff[i]])),powers=[new Map([[0,1]])];for(let d=1;d<p;d++)powers.push(mul(powers[d-1],F));
 let maps=powers.map(P=>{let cols=[];for(let a=lo;a<=hi;a++){let v=new Uint8Array(D);for(let [e,c] of P)if((e+a)%p===0)v[(e+a)/p-lo]=c;cols.push(v)}return cols});
 function go(v,d){let u=new Uint8Array(D);for(let a=0;a<D;a++)if(v[a])for(let b=0;b<D;b++)u[b]=(u[b]+v[a]*maps[d][a][b])%p;return u}
 function rankInsert(v,B){let w=Array.from(v);for(let i=0;i<D;i++)if(w[i]){if(B[i]){let x=w[i];for(let j=i;j<D;j++)w[j]=(w[j]-x*B[i][j]+p*p)%p}else{let z=1;while(z*w[i]%p!==1)z++;for(let j=i;j<D;j++)w[j]=w[j]*z%p;B[i]=w;return true}}return false}
 let one=new Uint8Array(D);one[-lo]=1;let basis=[],queue=[];for(let d=1;d<p;d++){let w=go(one,d);if(rankInsert(w,basis))queue.push({v:w,word:d.toString(),length:1})}
 let nn=0,det=null;for(let i=0;i<queue.length;i++){let {v,word,length}=queue[i];if(v[-lo]){det={word,length};break}for(let d=0;d<p;d++){let w=go(v,d);if(rankInsert(w,basis))queue.push({v:w,word:word+d.toString(),length:length+1})}}
 return {D,rank:queue.length,det,go,one,lo}
}
function least(exps,c,p){
 let {D,go,lo,one}=compile(exps,c,p);
 function basis(V){let B=[];for(let v of V){let w=Array.from(v);for(let i=0;i<D;i++)if(w[i]){if(B[i]){let x=w[i];for(let j=i;j<D;j++)w[j]=(w[j]-x*B[i][j]+p*p)%p}else{let z=1;while(z*w[i]%p!==1)z++;for(let j=i;j<D;j++)w[j]=w[j]*z%p;B[i]=w;break}}}return B.filter(Boolean)}
 let V=[null,basis(Array.from({length:p-1},(_,i)=>go(one,i+1)))],l=1;while(l<=D&&!V[l].some(v=>v[-lo])){l++;V[l]=basis(V[l-1].flatMap(v=>Array.from({length:p},(_,d)=>go(v,d))))}
 if(l>D)return null;
 let suffix=[],n=0n;function good(v,seq){for(let d of seq)v=go(v,d);return v[-lo]!==0}
 for(let j=l-1;j>=0;j--){let chosen=-1;for(let d=(j===l-1||j===0?1:0);d<p;d++){let cur=[d,...suffix];if((j===0?[one]:V[j]).some(v=>good(v,cur))){chosen=d;suffix=cur;n+=BigInt(d)*BigInt(p)**BigInt(j);break}}if(chosen<0)throw Error("lost")}
 return n;
}
function direct(exps,co,p,N){let A=new Map([[0,1]]),out=[1];for(let n=1;n<=N;n++){let B=new Map();for(let [i,a] of A)for(let j=0;j<exps.length;j++){let k=i+exps[j];B.set(k,((B.get(k)||0)+a*co[j])%p)}A=new Map([...B].filter(x=>x[1]));out.push(A.get(0)||0)}return out}
let cases=0,checks=0,hits=0;
for(let p of [2,3,5])for(let a=-4;a<0;a++)for(let b=a+1;b<=3;b++)if(b!==0)for(let c=Math.max(1,b+1);c<=4;c++)for(let e=1;e<p;e++){
 let f=[a,b,c],co=[1,1,e],d=compile(f,co,p),raw=direct(f,co,p,60),n=least(f,co,p);
 if(n!==null){hits++;if(n>60n||!raw[Number(n)]||raw.slice(1,Number(n)).some(Boolean))throw Error("first");}
 else if(raw.slice(1).some(Boolean))throw Error("zero");
 for(let j=0;j<=60;j++){let v=d.one,i=j;while(i){v=d.go(v,i%p);i=Math.floor(i/p)}if(v[-d.lo]!==raw[j])throw Error("moment");checks++}cases++
}
if(cases!==336||checks!==20496||hits!==328)throw Error("bank");
if(least([-9,-4,6],[1,1,1],3)!==5n||least([-9,-4,6],[1,1,2],3)!==20n)throw Error("cancellation");
```

## Archive links

- [Two Cartier depths and finite-jet obstruction](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/riemann_pascal_cartier_two_depth_jet_threshold_20261212.md) separates the named normalized precision from raw probe count; our dimension cutoff similarly counts actual coefficient states.
- [Repeated Cartier poles at arbitrary multiplicity](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/fermat_repeated_cartier_poles_arbitrary_multiplicity_20261212.md) replaces residue enumeration by a nilpotent cyclic operator; here the stable interior span replaces complete digit enumeration.
- [Noncommuting matrix stencil precision](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/noncommuting_matrix_stencil_linear_precision_cartier_register_20261212.md) retains signed correction terms before Cartier extraction. For p-power rather than field precision its bounded denominator would be a natural next input, but the Frobenius-inverse semilinear field proof here does not directly extend to Z/p^e.
- The earlier two-term decoder's mn-state bound can be sharper for particular binomials; it is cancellation-free between different balanced supports. The present decoder covers every support and actual signed cancellation, even when a reachability-only digit language cannot distinguish coefficients.
