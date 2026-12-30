# Projective pencil spectra constrain transitive conic orbits beyond the rational k census

2026-12-30. Two independent scoped arithmetic/moduli tests following [the rational full-rank k-family obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a5499702d9e0feb5de77d671d04097eb74280988) and the [rank-one mixed-contact grid](https://github.com/eliottcassidy2000/each-problem/commit/00b18b43710b57e2c44ce9d50851bd0f4ee7741b). These are necessary conditions on an actual transitive orbit of three discriminant conics. They do not assert that a general transitive fifteen-node parent has any particular normalization.

## 1. Projective unordered pencil ratios are actual invariants

For an unordered pair of nonsingular ternary conics with three simple pencil roots, the unordered root set of their generalized determinant pencil is preserved by projective plane changes (simultaneous congruence), up to multiplication by a common scalar and inversion (the two conics may be interchanged). For projective conic factors their defining forms are independently scalable, so precisely this common scalar ambiguity is allowed. Under semilinear action, apply the field automorphism to the three roots as well. In a physical bijective rank-one grid, the three singular pencil ratios are exactly the three ratios of the rank-one multiplier entries, so no separate eigenvalue calculation is required. The simple-root guard is automatic under [Heraclitus's length-four Walsh proof](https://github.com/eliottcassidy2000/each-problem/commit/04d487d5ed0505303fdb170c6ccf85daca7b65e7).

Suppose in the actual marked degree-five spread chart the three discriminant conics are one conjugate orbit. Then the marked-field stabilizer acts transitively on their three unordered pairs too. If any one pair has generalized roots proportional to rational numbers, all pair spectra must be projectively equivalent to that same rational set, modulo inversion. Semilinear conjugation does not alter rational relative ratios.

## 2. Exclude the k-family's transitive conic orbit at EVERY nondegenerate algebraic parameter

The full-rank noncommuting k-family has normalized multiplier bank
    [[1,1,1],[1,1/2,1/3],[3,1,3h]],
where h=(1+4k²)/(3(1+2k²)). Thus the three p-pair ratio sets are
    {1,1/2,1/3},   {1,3,3h},   {2,3,9h}.
The first is a rational set. For the second to be projectively equivalent to the first modulo inversion, its two entries 1 and 3 must be the unique ratio-three pair (up to order) in either {1,2,3} or {1,1/2,1/3}. Thus the missing entry must be 2 or 3/2 respectively. If 3h=3/2, the third set is {2,3,9/2}, whose normalized sets do not match either first set (their pair ratios include 9/4 instead of 3). If 3h=2, the equation
    (1+4k²)/(1+2k²)=2
gives 1=2, impossible wherever the chart denominator is nonzero.

Therefore no characteristic-zero algebraic k satisfying the ordinary nondegenerate three-conic chart guards can make this marked conic triple arithmetically transitive, once the first pair's rational relative eigenvalues are transported by actual semilinear stabilizer action. This excludes even irrational parameters for the **actual degree-five transitive chart orbit with its proven conic transitivity**. It uses no polar equality census. It is not an exclusion of every projective twist of a geometric cubic at irrational k where the chosen marked triple need not be in a degree-five chart orbit. The earlier stronger projective-twist theorem still applies to every rational k without that extra chart assumption.

## 3. A higher-dimensional rational multiplier normal form: exact spectral restriction

Consider the following larger noncommuting partial-grid normalization, with nonzero rational parameters B,C,H and D=C H:
    multiplier bank = [[1,1,1],[1,1/B,1/C],[C,1,D]].
Assume the physical bijective pairing guards, so the three roots are distinct in each of its three p-pairs. Their projective unordered sets are (inverting the first if desired)
    S12={1,B,C},   S13={1,C,D},   S23={B,C,CD}.
We are interested in the noncommuting support case D≠B and D≠1 (these are the zero offdiagonal correction factors below). If these three rational sets are pairwise projectively equivalent modulo inversion, then necessarily
    B=C²,   D=1/C.
This is an exact monomial matching statement including sign choices, not an inference from an arbitrary cubic field parameter.

Proof: there are twelve matchings from the three entries of S12 to either target triple (six permutations and two exponent signs). Write e_b,e_c,e_d for monomial exponents of B,C,D. Comparing target ratios removes projective scale; each pair of matchings supplies four homogeneous integer exponent rows. A rational solution's valuations at every rational prime satisfy these linear equations over Q, and its sign vector satisfies them modulo two. Conversely if a prohibited equality exponent lies in the row span and its sign parity is positive, that equality is forced in any rational solution. Enumerate the 12×12 pairs and eight sign vectors, discarding violations of distinctness or of D≠B,1. In every remaining chart the two exponent rows e_b−2e_c and e_d+e_c lie in the row span and have positive sign parity, forcing B=C²,D=1/C. The surviving sign patterns are B>0 and C,D of the same sign. The following exact integer-rank replay certifies the finite claim (ranks are computed by minors, no floating point).

```js
const assert=q=>{if(!q)throw Error("certificate")};
const Z=[0,0,0],eb=[1,0,0],ec=[0,1,0],ed=[0,0,1],S=[Z,eb,ec];
const sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),sc=(a,t)=>a.map(x=>x*t);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function rank(A){
 let v=A.find(x=>x.some(Boolean));if(!v)return 0;
 let w=A.find(x=>cross(v,x).some(Boolean));if(!w)return 1;
 let n=cross(v,w);return A.some(x=>dot(n,x)!==0)?3:2;
}
let permutations=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(j!=i)permutations.push([i,j,3-i-j]);
// Distinct sets and the noncommuting assumptions.
let forbid=[eb,ec,sub(eb,ec),ed,sub(ec,ed),sub(add(ec,ed),eb),sub(ed,eb)];
let targets=[sub(eb,sc(ec,2)),add(ed,ec)],survive=0;
for(let e of [-1,1])for(let p of permutations)for(let f of [-1,1])for(let q of permutations){
 let M=[sub(sc(sub(S[p[1]],S[p[0]]),e),ec),
        sub(sc(sub(S[p[2]],S[p[0]]),e),ed),
        sub(sc(sub(S[q[1]],S[q[0]]),f),sub(ec,eb)),
        sub(sc(sub(S[q[2]],S[q[0]]),f),sub(add(ec,ed),eb))];
 let r=rank(M);
 for(let mask=0;mask<8;mask++){let s=[mask&1,(mask>>1)&1,(mask>>2)&1],positive=v=>dot(v,s)%2===0;
  if(!M.every(positive))continue;
  if(forbid.some(v=>positive(v)&&rank([...M,v])===r))continue;
  assert(targets.every(v=>positive(v)&&rank([...M,v])===r));
  survive++;
 }
}
assert(survive===8);
console.log("8 surviving sign/matching charts, all B=C² and D=1/C");
```

## 4. A rational orthonormal-frame arithmetic obstruction (not arbitrary rational basis)

For clarity, the multiplier normalization above appears in the following physical matrix subfamily:
    P1=diag(1,1,1), P2=diag(1,B,C),
    Q1=diag(1,1,C), Q2=diag(1/B,1,1),
    Q3=I+R, where R has rank one supported on the first two coordinates.
Write its two diagonal corrections s,t and off-diagonal r with r²=st, and H=1+s+t. The third p-conic has upper block Q3/(C H) and last diagonal 1, giving the multiplier bank above. The rank-one condition Q3−P2/C fixes
    s=(C−1)(H−B/C)/(B−1),
    t=(B−C)(H−1/C)/(B−1).
Indeed its upper determinant is zero precisely when
    (C−B)s+(C−1)t=−(C−1)(C−B)/C,
and s+t=H−1 fixes the two values. In the present normalization B,C are distinct from 1 and each other; nonzero offdiagonal r corresponds to both s,t nonzero, equivalently D≠B,1 as used above.

The spectral constraint B=C²,D=1/C gives H=1/C², hence
    s=−(C−1)(C²+C+1)/(C²(C+1)),
    t=−(C−1)/(C(C+1)),
    r²=[(C−1)/(C²(C+1))]²·C(C²+C+1).
Here C≠0,±1 in the distinct-spectrum branch. If the orthonormal-frame matrix Q3 is rational, then r∈Q and the displayed equation requires a rational nonzero point on
    Y²=X³+X²+X.
This elliptic curve has only O,(0,0) over Q. An elementary proof uses standard 2-isogeny descent: the x-squareclass image for E with a=1,b=1 is trivial because its squarefree divisors divide 1 and x≥0 (x²+x+1>0). Its 2-isogenous E' is Y²=X³−2X²−3X, whose image is contained in ±1,±3 and all four classes occur at O,(0,0),(3,0),(−1,0). The descent formula 2^rank=|α(E)||α(E')|/4 gives rank zero. The good primes 5,7 each have point count eight, so torsion divides eight by prime-to-p reduction. There is only one nonzero rational 2-torsion point, and no order-four point: the duplication x-coordinate (x²−1)²/(4y²) could be zero only at x=±1, but the curve values there are 3 and −1, neither a rational square. Thus the only points are as claimed. This agrees with the independently tabulated curve [LMFDB 48a4](https://www.lmfdb.org/EllipticCurve/Q/48a4/), but the finite 2-descent proof does not rely on that table.

Therefore the rational orthonormal-frame noncommuting subfamily cannot have transitive conic spectra. **This last conclusion is not valid for arbitrary rational diagonal P1 with nonsquare entries** solely from this argument: the normalization P1=I can introduce a square-class twist in r, and the arithmetic obstruction changes. Nor does it assert that B,C,D are rational in an arbitrary transitive marked chart. Those are explicit remaining scopes. The spectral constraint itself is more general within its rational multiplier bank, and §2 needs no rationality of k.

No rational point on the full cubic, general simultaneous diagonalization, or unrestricted primitive-recursive decision has been asserted here.
