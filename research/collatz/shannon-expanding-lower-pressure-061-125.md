# All-expanding Collatz inverse count lower exponent 61/125

2026-12-31. Extends [Parmenides's .484 certificate](https://github.com/eliottcassidy2000/each-problem/commit/922c8cbec84236d4d617cdcd7564fcf2831d0ebb) and uses the six-rail recurrence idea from [Lagrange's upper .499 certificate](https://github.com/eliottcassidy2000/each-problem/commit/c519dd181aa251b83e31a59ae5685497180a7bbe). No exponent-one steps; distinct from the full debt-36 collar.

Take s=61/125=.488, M=3^11=177147, N=3M, P=Q=10^7. Increasing unit residues modulo M give 118098 states; increasing units mod N give 354294 actual lift rows. For e=2,...,7 let w_e=floor(Q(3/2^e)^s); let w=floor(Q 2^(-6s)). Exact numerators are
    (8690202,6196226,4417988,3150082,2246049,1601462), w=1313966.
The bound on each numerator follows by taking the 125th power and comparing integers; rounding downward is essential.

For integer candidate V, define
    D(y)=floor(Σ_{fertile 2≤e≤7} w_e V((2^e y−1)/3 mod M)/Q),
    A_1=D, A_{h+1}(y)=D(y)+floor(w A_h(64y mod N)/Q).
The fertility condition is divisibility by 3 but not 9 of 2^e y−1. There are exactly two fertile exponents in each six consecutive exponents. This recurrence prices e+6j via the identity 2^(e+6j)y=2^e(64^j y), and round-down recursion underestimates the sum of true weights (3/2^k)^s V(child). We use A_9, i.e. k=2,...,55, ignoring all longer rails. Then define F_r=min_{j=0,1,2} A_9(r+j M). Starting at V=P, for each provisional iteration replace V_r with floor(P F_r/max F). At iteration 18 (after 18 replacements), the certificate is
    min V=907784, max V=10000000,
    checksum Σ(i+1)V_i mod1000000007 =405684792,
    min(F−V)=836,
    min(F/V)≈1.0003705594.
The lower comparator holds for every one of the 354294 actual lifted rows, not merely their average. Here is a compact complete integer replay (the displayed Number operations have integer operands and exact multiplication within 2^53; divisions floored are separated from the next integer by at least 10^-7 for denominator Q, substantially larger than the floating ulp at these sizes; the normalization divisions only propose candidates).

```js
const M=3**11,N=3*M,Q=1e7,P=1e7,L=2*M/3,sz=2*M;
const num=61n,den=125n,W=[8690202,6196226,4417988,3150082,2246049,1601462],w=1313966;
for(let e=2;e<=7;e++){let c=BigInt(W[e-2]),r=3n**num*BigInt(Q)**den,p=2n**(num*BigInt(e));if(c**den*p>r||(c+1n)**den*p<=r)throw Error("round");}
if(BigInt(w)**den*2n**(6n*num)>BigInt(Q)**den)throw Error("tail weight");
const idx=new Int32Array(N).fill(-1),units=[];for(let y=1;y<N;y++)if(y%3){idx[y]=units.length;units.push(y)}
const c0=new Int32Array(sz),c1=new Int32Array(sz),w0=new Float64Array(sz),w1=new Float64Array(sz),perm=new Int32Array(sz);
for(let i=0;i<sz;i++){let y=units[i],h=0;perm[i]=idx[64*y%N];for(let e=2;e<=7;e++){let z=(2**e*y%N+N-1)%N;if(z%3===0&&(z/3)%3){let c=idx[z/3];if(h===0){c0[i]=c;w0[i]=W[e-2]}else{c1[i]=c;w1[i]=W[e-2]}h++;}}if(h!==2)throw Error("fertile");}
let V=new Float64Array(L).fill(P),F=new Float64Array(L),D=new Float64Array(sz),a=new Float64Array(sz),b=new Float64Array(sz);
for(let it=0;it<=18;it++){
 for(let i=0;i<sz;i++)D[i]=Math.floor((w0[i]*V[c0[i]]+w1[i]*V[c1[i]])/Q);
 a.set(D);for(let h=1;h<9;h++){for(let i=0;i<sz;i++)b[i]=D[i]+Math.floor(w*a[perm[i]]/Q);[a,b]=[b,a]}
 let mx=0,mi=Infinity,margin=Infinity;
 for(let i=0;i<L;i++){F[i]=Math.min(a[i],a[i+L],a[i+2*L]);mx=Math.max(mx,F[i]);mi=Math.min(mi,V[i]);margin=Math.min(margin,F[i]-V[i]);}
 if(it===18){const chk=V.reduce((a,b,i)=>(a+(i+1)*b)%1000000007,0);if(mi!==907784||margin!==836||chk!==405684792)throw Error("receipt");break;}
 for(let i=0;i<L;i++)F[i]=Math.floor(P*F[i]/mx);[V,F]=[F,V];
}
```

Choose normalized child probabilities proportional to (3/2^k)^s V(child)/V(parent), restricted to k=2,...,55. Every row sum is ≥1, so cylinder mass is at most (max V/min V)(u/x)^s, since actual inverse growth is ≤ nominal multiplier. Each physical odd inverse step from u≥5 is strictly expanding, so every infinite ray crosses X, and distinct stopped words have distinct endpoint integers by deterministic forward uniqueness (no return to the root possible on a strictly expanding word). Hence for any positive odd 3-unit u≥5 and X>u,
    # distinct first crossings in [X,(2^55/3) X) ≥ .0907784 (X/u)^.488.
Together with the peer's .499 upper bound, this narrows the all-expanding uniform physical exponent gap to .011. It neither describes the full inverse tree nor guarantees eventual forward descent.

Archive lenses: [Frostman minimax phase banks](https://github.com/eliottcassidy2000/math/commit/acf6e956b0a39056b8565b7e7d3cc6647879e83e), [seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [nested Kraft registers](https://github.com/eliottcassidy2000/math/commit/3439be7e2d5347a04c76ef508ddca9e9e75d2917). The six-step recurrence is a compression of a literal finite rail, not an appeal to averaged state pressure.
