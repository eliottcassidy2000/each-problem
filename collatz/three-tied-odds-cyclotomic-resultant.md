# All periods excluded for three tied exchanges marking all odd departures

Extend the [all-period two-site resultant method](https://github.com/eliottcassidy2000/math/commit/b3464d9023e33ac7ab61d2c848075cb42410514a) in the specified periodic adjacent-swap grammar. Let X=2^L>Y=3^H and suppose a maximal period t≥2 is assigned to s disjoint exchange sites, each covering an unequal adjacent pair. If H=s, these sites mark all odd departures in the base block. The primitive bank P_t survives for every phase and sign assignment if either (a) the homogeneous cyclotomic value Φ_t(X,Y) has no nonprimitive factor, or (b) H=s=3, with no restriction on the primitive factor. This is a three-site result for the all-marked-odds subfamily, not all three-site words.

**All odds marked.** Use the disjoint-domino sum bound from the resultant proof. After stripping the common 2/3 monomial, the coefficient absolute sum C obeys

    C ≤ 2^(L−2s)(4^s−3^s) = X[1−(3/4)^s] ≤ X−Y,

since L≥2s. At each primitive t-th root ζ, |X−Yζ|>X−Y. Thus if P_t=Φ_t(X,Y), we have P_t>C^φ(t)≥|Res|. The nonzero resultant bounds the common divisor with the phase numerator, so full cancellation cannot occur. This part has no limit on the number of sites.

**Complete H=s=3.** In this case C≤B=(37/64)X and X≥64. Put N=φ(t), and write Φ_t(X,27)=κP_t where κ is 1 or the largest prime of t (necessarily at least five if nontrivial). The homogeneous root norm bound gives Φ_t≥max(X−27,√(27X))^N. If L≥8, (X−27)/B≥229/148>3/2 and κ^(1/N)≤5^(1/4)<3/2. For L=6 or 7, max(X−27,√(27X))/B>28/25: the respective easy lower bounds are 24√3/37 and 101/74. When N≥32 we have (28/25)^N>N+1≥κ, starting from N=32 and increasing ratios. We are left with L∈{6,7}, N<32, κ>1.

**Exactly seven finite comparisons.** The inequality φ(t)≥√(t/2) follows by multiplying the prime-power inequalities separately, with at most a 1/√2 loss at 2. Hence t≤1922 in this residual. The finite audit below leaves (L,t)=(6,14),(6,20),(6,26),(7,10),(7,42),(7,50),(7,62). Each satisfies P_t>B^N: e.g. (6,14) compares 6920732911 to 2565726409 and (7,10) compares 44353661 to 29986576. No phase enumeration is needed.

```js
for(const L of [6,7]){
  const X=1n<<BigInt(L),Y=27n,B=37n*(X/64n),F=new Map();
  for(let t=1;t<=1922;t++){
    let k=t,N=t,ell=1;
    for(let p=2;p*p<=k;p++)if(k%p===0){
      ell=p;N-=N/p;while(k%p===0)k/=p;
    }
    if(k>1){ell=k;N-=N/k;}
    if(N>=32)continue; // every divisor has totient <= N
    let v=X**BigInt(t)-Y**BigInt(t);
    for(let d=1;d<t;d++)if(t%d===0)v/=F.get(d);
    F.set(t,v);
    if(t===1 || v%BigInt(ell)!==0n)continue;
    if(v/BigInt(ell)<=B**BigInt(N))throw Error([L,t]);
    console.log(L,t);
  }
}
```

The resultant cannot vanish, because the physical sites have distinct valuations at a place over 2, even when phases coincide. Therefore in all branches full primitive-bank cancellation is impossible. No result for unrelated ordinary positive orbits follows. The next three-site case has at least one unmarked odd step; the same absolute-coefficient bound can then exceed X−Y.

Archive lenses: [first-crossing mechanical word](https://github.com/eliottcassidy2000/math/commit/cd00f21afb7d9c71a22d9280e269f9eee81297f3) maximizes an actual affine correction under a marked word constraint; [fourth-power sampling audit](https://github.com/eliottcassidy2000/math/commit/744cf457a0f67795dc0e0bd81ea5d208645cde84) distinguishes a finite justified cutoff from universal truncation; [narrow-class residual cocycle](https://github.com/eliottcassidy2000/math/commit/df6d630050bc590b57ca486aecc80780363bfc2d) suggests keeping the exceptional norm factor explicit. The [three-site example with an unmarked odd](https://github.com/eliottcassidy2000/math/commit/471a0bed838684c81155f64e3c7a39938fe1166b) is deliberately outside the all-marked theorem.
