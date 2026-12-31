# Signed pair-clock spectrum and all-multiplier tight replacement family (opus s699signed)

[Actual archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/signed-lrc-theory-sign-is-a-cut-and-the-worryset-splits-s699.md). The observer clearance is unchanged by signs. We separate the weighted pair-clock structure from the actual clearance, then prove a larger exact tight family.

## 1. Weighted signed pair clocks: exact maximum and first excess
Let 0<v_1<...<v_m, δ_i=v_i−v_{i−1}, v_0=0, W(ε)=Σ_{i<j}|ε_i v_i−ε_j v_j|, W_0=W(all plus). Opposite signs add 2v_i on pair i<j. If A_i,B_i are plus/minus counts in suffix i..m, then
`W=W_0+2Σ_i δ_i A_i B_i`.
For r=m−i+1 and suffix signed sum D_r, A_iB_i=(r²−D_r²)/4. Hence
`W_max=W_0+2Σ_i δ_i floor(r²/4)`,
with equality iff every suffix is balanced (|D_r|≤1). All maximizers pair off successive adjacent labels starting at the largest end, one of each sign per pair, and free final singleton when m is odd. There are M=2^ceil(m/2) maximizers, counting global reversal separately.

The exact half-deficit (W_max−W)/2 is Σ_i δ_i(D_r²−(r mod2))/4. Thus for m≥2 the first positive deficit is g=min δ_i over even r. The first nonbalanced suffix must be even, reaching |D_r|=2; this alone costs δ_i≥g. Conversely an isolated even defect is possible by two equal steps followed, if present, by a step toward ±1 and an opposite step toward zero. Equality requires precisely one such defect at a minimizing r. If r=m even, the final pair changes from opposite to equal signs and still gives two choices: M first-excess assignments. If r<m, the defect spans the adjacent pair boundary (or final singleton) and reduces two independent sign choices to one, giving M/2 assignments. Sum these contributions over all minimizing even r. No hidden overlap because defect positions are unique. A dynamic program reading labels from largest to smallest with state (D_r, accumulated deficit) and steps ±1 gives the full exact coefficient table; for integer speeds this is a polynomial generating function.

Direct replay of 220 strictly increasing speed banks, m=2..12, 163,760 sign masks, verifies both extrema and both counts:
```js
for(let m=2;m<=12;m++)for(let c=0;c<20;c++){
 let V=[],v=0;for(let i=0;i<m;i++){v+=1+(i*i+7*c*i+c*c)%6;V.push(v)}
 let vals=new Map,base=0,max=0,g=Infinity,es=[];
 for(let i=0;i<m;i++){
  let delta=V[i]-(V[i-1]||0),r=m-i;
  max+=2*delta*Math.floor(r*r/4);
  if(r%2===0){if(delta<g){g=delta;es=[]}if(delta===g)es.push(r)}
  for(let j=i+1;j<m;j++)base+=V[j]-V[i];
 }
 max+=base;
 for(let mask=0;mask<(1<<m);mask++){
  let W=0;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)
   W+=Math.abs(((mask>>i&1)?-V[i]:V[i])-((mask>>j&1)?-V[j]:V[j]));
  vals.set(W,(vals.get(W)||0)+1);
 }
 let sorted=[...vals.keys()].sort((a,b)=>b-a),M=2**Math.ceil(m/2);
 if(sorted[0]!==max||vals.get(max)!==M||sorted[1]!==max-2*g||
 vals.get(sorted[1])!==es.reduce((s,r)=>s+(r===m?M:M/2),0))throw Error([m,c]);
}
```

## 2. Exact modular zero-clock law
For any odd modulus C, fold the original residues into bins {a,−a}, each of size m_a (a chosen representative), plus zero of size m_0. Under independent signs exactly K_a~Bin(m_a,1/2) signed residues in that bin equal a, independently across bins. Total zero difference clocks (signed equality mod C) are
`binom(m_0,2)+Σ_a [binom(K_a,2)+binom(m_a−K_a,2)]`.
Thus their PGF is z^{binom(m_0,2)} ∏_a 2^{-m_a}Σ_j binom(m_a,j) z^{binom(j,2)+binom(m_a−j,2)}. This counts sum and difference zero clocks, not merely the antipodal partners of the original bank. The weighted cut maximum cannot itself establish clearance.

## 3. Every multiplier near the penultimate AP label
For n≥5, k≥2 and d=n−2, let V(n,k)=[1,n−1] minus {d}, plus {kd}. Then M(V)=1/n exactly iff every prime below 2k divides d. Otherwise M(V)>1/n. In the tight case the complete weak safe set on the circle is precisely the reduced a/n grid. This extends Heraclitus's [all-order k=2 result](https://app.slack.com/archives/C0CR5PHT4LR/p1798728531023099) to arbitrary multipliers.

Use the core [1,d−1]. In a Farey interval of order d−1, adjacent fractions a/b,c/e have core clearance min(bt−a,c−et); the mediant peak is 1/(b+e). For completeness: for every j≤d−1, choose integer u nearest jt; numerator difference from either parent gives the same lower bound, because the unimodular pair represents any rational u/j as an integer combination of parents, and a fraction strictly between parents would have denominator ≥b+e>d−1. More explicitly, for t between parents, if u/j≤a/b then j t−u=j(t−a/b)+(ja/b−u); for u/j<a/b we have ja−bu≥1, so this is ≥1/b≥bt−a on the interval (bt−a≤1/e, but using c−et≤1/b always suffices); when u/j=a/b the coefficient is j/b≥1. The analogous right-parent argument handles u/j≥c/e. The two parent denominators attain the two candidate distances (or make an even smaller distance that the lower bound rules out). Therefore only mediant denominators s=d,d+1,n can attain 1/n. At s=n the only safe possibility is the peak, a reduced a/n.

For s=d+1, each parent denominator b≥2 (other parent cannot be d), and the aperture to one side is δ≤1/(snb). Speed s=d+1 would then have clearance ≤1/(nb)<1/n, eliminating that entire cell.

For s=d, reflect to the left side t=a/d−δ with left-parent denominator b and ba≡1 mod d. The core aperture is 0≤δ≤U=2/(dnb). If b≥2, then a≥2, and the phase of speed d+1 is a/d−(d+1)δ. Its lower bound is 2/d−(d+1)/(dn)=(d+3)/(dn)>1/n; its upper bound ≤(d−1)/d<1−1/n. Thus the remaining speed kd gives a strict witness precisely if kd·U>1/n or b<2k, choosing δ just above 1/(kdn) inside the aperture. Necessity uses ||kdδ||≤kdδ; no wrap can improve the failure.

If b=1, then a=1 and the phase of d+1 decreases from 1/d to −1/n at U. The only safe portion is 0≤δ≤2/[dn(d+1)] or the lone endpoint δ=2/(dn), namely t=1/n. The initial interval gives a strict witness iff 2k>d+1; if so the available parent b=d−1 already satisfies b<2k. Thus a strict witness occurs exactly when the least integer b≥2 coprime to d is <2k. This least b is prime and ≤d−1. When no strict witness exists, all primes <2k divide d; in particular d even and 2k≤d−1. The equality b=2k cannot occur for any coprime b, so no extra endpoint arises from intermediate apertures. Every reduced a/n is safe because kd≡−2k mod n is nonzero, as are all unchanged speeds modulo n. The only b=1 extra endpoint is already 1/n (and its reflection). This proves exact weak safe set and tightness.

For fixed k the tight n are n≡2 mod the primorial of all primes <2k. At k=2 this is n≡2 mod6, starting at n=8, not n=14. At k=3, n≡2 mod30 starting at n=32; at k=4, n≡2 mod210 starting n=212. The following independent rational interval replay checked every n=5..120 and k=2..40 (4524 cases), including exact point-only safe sets in tight cases.
```js
function clip(I,v,n){
 let J=[],j=0,B=n*v;
 for(let k=0;k<=Math.floor(v/2);k++){
  let A=n*k+1,C=n*k+n-1;
  while(j<I.length&&I[j][2]*B<A*I[j][3])j++;
  for(let jj=j;jj<I.length&&I[jj][0]*B<=C*I[jj][1];jj++){
   let [a,b,c,d]=I[jj],l=A*b>=a*B?[A,B]:[a,b],r=C*d<=c*B?[C,B]:[c,d];
   if(l[0]*r[1]<=r[0]*l[1])J.push([...l,...r]);
  }
 }
 return J;
}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let n=5;n<=120;n++){
 let d=n-2,I=[[0,1,1,2]];
 for(let u=1;u<=d-1;u++)I=clip(I,u,n);
 I=clip(I,d+1,n);
 for(let k=2;k<=40;k++){
  let J=clip(I,k*d,n),p=2;while(gcd(d,p)!==1)p++;
  let strict=J.some(([a,b,c,e])=>a*e<c*b);
  if(strict!==(p<2*k)||!J.length)throw Error([n,k]);
  if(!strict&&J.some(([a,b])=>(a*n)%b!==0||gcd(a*n/b,n)!==1))throw Error("extra");
 }
}
```

## 4. Shell parity of the tight family
Take C=2n−1=2d+3. Tightness implies 2k≤d−1. If k=2l is even, kd≡−3l mod C, so exactly one opposite-residue partner exists, label 3l in the core, and there is no original same-residue pair. If k=2l+1 is odd (l≥1), kd≡d−3l mod C lies in [1,d−1]; exactly one original same-residue pair, no opposite-residue pair. All old labels are distinct and their pair sums below C. In both cases the folded double bin yields one signed zero-clock with probability one half, and zero otherwise. The signs needed are opposite for even k, equal for odd k. This probability stays one half among the exact max-writhe sign assignments, since the new largest label lies in a pair with d+1 and its colliding old label lies in a different block. Thus shell-partners only detect one parity of the infinite tight replacement family; the full signed zero-clock register detects both. No unrestricted equality classification or LRC proof follows.

Three archive lenses: [Farey cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [joint cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [named residue seam](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa). The recent [Hardy fixed-order equality theorem](https://github.com/eliottcassidy2000/each-problem/commit/b04622c316fe5bae67015c35b513433daa0eff5e) supplies the n=14 reference; this is the exact all-multiplier classification for the one replacement, not its extrapolation to arbitrary banks.
