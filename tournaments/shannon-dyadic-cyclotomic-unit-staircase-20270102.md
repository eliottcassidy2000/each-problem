# Dyadic unit group invariants beyond the cyclotomic Smith staircase

This builds on [primitive integral order theorem](https://github.com/eliottcassidy2000/each-problem/commit/110255cf7afc7297d998094e1b5cc1849f918cd0) and [peer's conductor and residue branch computation](https://app.slack.com/archives/C0CR5PHT4LR/p1798872967328099?thread_ts=1797987000.299619&cid=C0CR5PHT4LR).

Let d>1 be odd, f=phi(d), O=Z_2[mu] with mu=−w/(1+w), w primitive order d. Write e=ord_d(2), g=f/e. Thus O is a product of g unramified degree-e rings. For each integer a>=2 put R_a=Z_2[2^a mu]. Its conductor is 2^{a(f−1)}O by the same coefficient duality as a=1. The following describes the entire finite abelian group O^×/R_a^×, not just its order.

In O/2O with power basis mu^i, i=0,...,f−1, form the F2-linear map F−I, x↦x²−x. Let P be the highest-nonzero-index pivot set of its image (perform binary Gaussian elimination reading power coordinates from largest to smallest). Put s_i=max(2,ai). Then the odd-order part of O^×/R_a^× is (Z/(2^e−1))^g and the 2-primary part is

    (Z/2)^{g−1}  direct sum  ⊕_(i=0)^(f−1) Z/2^{s_i−2+1_{i in P}}.

Zero exponents denote trivial groups. The pivot set can depend on the *actual marked ordinary eigenvalue*; it cannot be replaced by just its degree.

## Proof

The Teichmuller units split off the odd component. For the principal units U=1+2O, log is defined with kernel choices of ±1 on each dyadic branch. On 1+4O log and exp are mutually inverse. Modulo 4O, log(1+2x)=2(x−x²) because all subsequent terms are divisible by 4. Hence log(U) is precisely the lattice A=4O+2 lifts of im(F−I). Indeed it contains 4O and has exactly this reduction. Rank of F−I is f−g, since its kernel is one F2 line per field.

For a>=2, R_a units reduce modulo 4O to scalar odd residues, so R_a^×=±1 times (R_a^×∩(1+4O)). Let L=log(R_a^×∩(1+4O)). It is NOT in general the original diagonal coefficient lattice: division by powers of 2 in log prevents termwise identification. Instead define b_0=log(5)/4, and b_i=log(1+2^(ai) mu^i)/2^(ai) for i>=1. Each b_i is congruent mod2 to mu^i, including b_0=1 mod2. All listed units are invertible in the complete R_a: 2^a mu has nilpotent reduction mod2R_a. Thus the b_i form an O-module Z_2 basis and the lattice L' spanned by 2^{s_i} b_i is contained in L.

To prove equality, use any 2^M O contained in R_a with M>=2, so principal-unit cosets can be counted modulo 2^M O. The map x↦1+x is a bijection of the corresponding additive and unit sets, hence [1+4O:R_a∩(1+4O)]=[4O:R_a∩4O]=2^{sum(s_i−2)}. Log identifies this index with [4O:L], and the determinant of the b_i basis gives exactly the same index for L'. Therefore L'=L.

Adapt this b_i basis to the highest-index pivot set P of im(F−I), replacing each pivot vector by itself plus lower-index coordinates, using integral lifts of the mod2 coefficients. This upper-unitriangular change preserves the scaled diagonal lattice L because the s_i are nondecreasing. In the new basis b'_i, A is spanned by 2 b'_i at pivots and 4 b'_i otherwise, whereas L remains spanned by 2^{s_i} b'_i. This gives precisely the displayed quotient A/L.

Finally log's finite kernel splits off compatibly with the subgroup 1+4O: choose an arbitrary unit lift of every pivot generator 2 b'_i (its square is in 1+4O and equals exp(4 b'_i)); choose exp(4 b'_i) at every nonpivot. The continuous Z_2-power products give a section of log, which agrees with exp on all 4O. The diagonal sign is already in R_a^×, while all g branch signs belong to ker log. This proves the separate (Z/2)^{g−1} summand, not just a cardinality equality.

As a check, the sum of all listed 2-primary exponents is a f(f−1)/2+1−f, precisely the conductor count of units. The total cardinality is 2^{a f(f−1)/2+1}(1−2^{−e})^g.

## Examples at a=2
d=3: 2-exponents [1]; d=5: [1,1,3,4]; d=7: [1,3,5,7,9]; d=15: [1,1,3,5,7,9,11,12]. Thus a uniform ordinary-to-skew field change can have genuinely different unit quotients even before considering the global class group.

Compute the marked pivot set by transforming the mod2 cyclotomic polynomial under w=mu/(1+mu) and reducing monomial squares. This code checks the exponents' total for odd d<=31 and lists the marked pivots.
```js
console.log((function(){const deg=x=>x===0n?-1:x.toString(2).length-1;
function div(a,b){let q=0n;while(deg(a)>=deg(b)){let s=BigInt(deg(a)-deg(b));a^=b<<s;q^=1n<<s;}return [q,a]}
function mul(a,b){let c=0n;while(b){if(b&1n)c^=a;b>>=1n;a<<=1n;}return c}
let cyclo=new Map();
for(let d=1;d<=31;d+=2){let p=(1n<<BigInt(d))|1n;for(let e=1;e<d;e+=2)if(d%e===0){let [q,r]=div(p,cyclo.get(e));if(r)throw Error("div");p=q}cyclo.set(d,p);}
let out=[];for(let d=3;d<=31;d+=2){
 let p=cyclo.get(d),f=deg(p),g=0n;
 for(let i=0;i<=f;i++)if((p>>BigInt(i))&1n){let q=1n;for(let k=0;k<f-i;k++)q=mul(q,3n);g^=q<<BigInt(i)}
 if(deg(g)!==f)throw Error("degree");
 let piv=new Map();for(let i=0;i<f;i++){let v=div(1n<<BigInt(2*i),g)[1]^(1n<<BigInt(i));while(v){let j=deg(v);if(piv.has(j))v^=piv.get(j);else{piv.set(j,v);break}}}
 let P=[...piv.keys()].sort((a,b)=>a-b),gcount=f-P.length,exps=Array(gcount-1).fill(1);
 for(let i=0;i<f;i++){let v=Math.max(2,2*i)-(piv.has(i)?1:2);if(v>0)exps.push(v)}exps.sort((a,b)=>a-b);
 if(exps.reduce((a,b)=>a+b,0)!==f*(f-1)+1-f)throw Error("unit order");out.push({d,f,g:gcount,P,exps});}
return out;})());
```

Pinned archive links: [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [Frobenius rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f). This is a deep-order dyadic unit invariant; the original a=1 logarithmic layer is not asserted to have this same factor law, and the class group still needs global units. See the addendum for the separate original-depth correction.


## Addendum: the original depth a=1

Use the same formula with s_i=max(2,i), but delete exactly ONE cyclic factor Z/2 from the resulting list (the odd part remains unchanged). Here is why.

The proof of the log lattice on R_1∩(1+4O) works verbatim by taking the generators 1+2^{s_i}mu^i, including s_1=2. The same determinant comparison and marked pivots therefore compute the quotient by ±1 and R_1∩(1+4O). The full R_1^× contributes exactly one further generator u=1+2mu: its mod4 image, together with −1, exhausts the four residues 1+2(c_0+c_1mu), c_i∈F2. These four residues are distinct since f>=2.

The class of u has order two because u² belongs to R_1∩(1+4O), and is NOT divisible by 2 in the previous quotient: log u mod4O is 2(mu−mu²), which is nonzero because mu and 1+mu are units in O/2O. The log images of squares are all in 4O; the previously factored subgroup's log images are also in 4O. In a finite abelian 2-group an order-two element outside twice the group splits off a cyclic order-two summand (use the decomposition into cyclic powers of two; it has a nonzero component on an order-two factor). Quotienting by u therefore deletes exactly one factor Z/2. This yields the original skew-generated order unit group, without identifying a logarithm with the raw coefficient lattice.
