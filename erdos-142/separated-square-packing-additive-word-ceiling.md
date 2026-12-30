# Erdős #142: a ceiling for the separated-point square argument

This concerns one packing proof, not a lower bound for the actual interval maximum. It is an independent extension of the dossier's [packing and sharp 18-point witness](https://github.com/0thernes/erdos-142-frontier-dossier/blob/98b2abf9fe8f4608e1fd79570b5126626229a6c2/lab/orbit_transfer/SquareBound.lean). The signed means and the asymptotic remain open.

## Exact width in the no-carry regime

Let g(m) be the minimum sum of a length-m word of nonnegative integers avoiding additive squares, meaning equal sums on adjacent blocks of the same positive length. Let L(n,m) be the least span of m+1 AP-free points with all consecutive gaps at least n. Then

    L(n,m) >= mn+g(m), with equality if n>g(m).

Indeed write the points as z_i=in+P(i), with P the prefix sum of the nonnegative gap excesses. An additive square would give an AP of the points at equally spaced indices. Conversely, on a minimizing word any non-equally-spaced index triple has base contribution with magnitude at least n, whereas monotonicity gives |P(i)-2P(j)+P(k)| <= g(m) for i<j<k. Thus a carry cannot generate an AP when n>g(m). Every word that minimizes separately on m and k is *not* assumed to concatenate: rather, the two restrictions of the minimizing length-(m+k) word show g(m+k)>=g(m)+g(k). Consequently lim g(m)/m exists. The dossier's 17-gap packing and sharp witness give g(17)=17: a putative smaller excess produces a separated 18-point witness inside [0,17n+17) for n>17, contradicting the separated-point lemma used in that packing proof.

Greedy extraction from a set of >m r_3(n) sites gives m+1 points with gaps at least n: remove the length-n interval to the right of the smallest remaining site at each step. Consequently r_3(L(n,m)) <= m r_3(n). At length L(n,m)+1 the separated-point impossibility is no longer available. This says nothing about the abundance of such separated configurations in genuinely large AP-free sets.

## Explicit barrier on the square scale

Use the 153-uniform *source* substitution of [Liu and Liu, §§2 and Appendix A](https://hexagonmath.org/pdf/2612.06613v1). Its alphabet is 0,...,13, the image sum is 702+45a on a, the fixed point starts at 13, and the paper's finite checks certify additive-square avoidance. No assertion about its final five-label coding is needed. Independently replayed the source checks below.

Put D(t)=2P(t)-13t for the fixed point's prefix sum P. The image-sum formula gives D(153q+r)=45D(q)+e(q,r) with |e(q,r)|<=680 (exact maximum over one image). Thus for m>=1, k=floor(log_153 m), all t<=m satisfy |D(t)|<=B_k=680(45^(k+1)-1)/44. For the reflected word a↦13-a the centered discrepancy merely changes sign, while additive-square avoidance remains true. Choose whichever of these two words has P(m)<=floor(13m/2).

For z_i=in+P(i), an AP with unequal index spacings would require
    (n+13/2)(i-2j+k') = -(D(i)-2D(j)+D(k'))/2.
The right side has absolute value at most 2B_k. Equal index spacings are excluded by the source avoidance certificate. Thus whenever n+13/2>2B_k,
    L(n,m) <= mn+floor(13m/2).
In particular the excess cost has limiting slope at most 13/2. The inequality applies for all large n uniformly over m=O(n), since log_153(45)=0.756725...<1. Taking m=n-7 yields mn+floor(13m/2)<n², so there is an AP-free (n-6)-point separated witness inside the n² interval. The greedy count plus separated-point impossibility alone therefore cannot prove r_3(n²)<=(n-7)r_3(n) at all sufficiently large n. This is a limit of the proof method only; the witness has n-6 sites, nowhere near the claimed extremal bound.

## Source replay (Node.js)

The 14 lines below are the 153-digit words from Appendix A (CC BY 4.0, Chunqing Liu and Chuyu Liu).
```js
const W = `324340410313210703243404103b37107032434041ad6371070324340410313210703243404103b8210703243459b5dbdc6aca8c9d9a9b5d682107032434041031dc6aca8c9d9541ad6371070
dc9d95410313210703243404103b37107032434041ad6371070324340410313210703243404103b8210703243459b5dbdc6aca8c9d9a9b5d682107032434041031dc6aca8c9d9541ad6371070
dc9d9a9ba3b8210703243404103b37107032434041ad6371070324340410313210703243404103b8210703243459b5dbdc6aca8c9d9a9b5d682107032434041031dc6aca8c9d9541ad6371070
dc9d9a9ba3bdcbac53243404103b37107032434041ad6371070324340410313210703243404103b8210703243459b5dbdc6aca8c9d9a9b5d682107032434041031dc6aca8c9d9541ad6371070
dc9d9a9ba3bdcbaca8c9d954103b37107032434041ad6371070324340410313210703243404103b8210703243459b5dbdc6aca8c9d9a9b5d682107032434041031dc6aca8c9d9541ad6371070
dc9d9a9ba3bdcbaca8c9d9a96031dc6ac532434041ad6371070324340410313210703243404103b8210703243459b5dbdc6aca8c9d9a9b5d682107032434041031dc6aca8c9d9541ad6371070
dc9d9a9ba3bdcbaca8c9d9a96031dc6aca8c9d9541ad6371070324340410313210703243404103b8210703243459b5dbdc6aca8c9d9a9b5d682107032434041031dc6aca8c9d9541ad6371070
dc9d9a9ba3bdcbaca8c9d9a96031dc6aca8c9d9a9b5dbdc6570324340410313210703243404103b8210703243459b5dbdc6aca8c9d9a9b5d682107032434041031dc6aca8c9d9541ad6371070
dc9d9a9ba3bdcbaca8c9d9a96031dc6aca8c9d9a9b5dbdc6aca8c9840410313210703243404103b8210703243459b5dbdc6aca8c9d9a9b5d682107032434041031dc6aca8c9d9541ad6371070
dc9d9a9ba3bdcbaca8c9d9a96031dc6aca8c9d9a9b5dbdc6aca8c9d9a9b5813210703243404103b8210703243459b5dbdc6aca8c9d9a9b5d682107032434041031dc6aca8c9d9541ad6371070
dc9d9a9ba3bdcbaca8c9d9a96031dc6aca8c9d9a9b5dbdc6aca8c9d9a9b5d6876ac53243404103b8210703243459b5dbdc6aca8c9d9a9b5d682107032434041031dc6aca8c9d9541ad6371070
dc9d9a9ba3bdcbaca8c9d9a96031dc6aca8c9d9a9b5dbdc6aca8c9d9a9b5d6876aca8c9d954103b8210703243459b5dbdc6aca8c9d9a9b5d682107032434041031dc6aca8c9d9541ad6371070
dc9d9a9ba3bdcbaca8c9d9a96031dc6aca8c9d9a9b5dbdc6aca8c9d9a9b5d6876aca8c9d9a9b5dbd710703243459b5dbdc6aca8c9d9a9b5d682107032434041031dc6aca8c9d9541ad6371070
dc9d9a9ba3bdcbaca8c9d9a96031dc6aca8c9d9a9b5dbdc6aca8c9d9a9b5d6876aca8c9d9a9b5dbdc6acad243459b5dbdc6aca8c9d9a9b5d682107032434041031dc6aca8c9d9541ad6371070`.split("\n").map(w=>[...w].map(t=>parseInt(t,16)));
const F=W.map(w=>w.reduce((v,x)=>(v.push(v.at(-1)+x),v),[0]));
const check=(p)=>{if(!p) throw Error("source check");};
check(W[13][0]===13);
for(let a=0;a<14;a++) check(W[a].length===153&&F[a][153]===702+45*a);
let mixed=0, tests=0, B=0;
for(let r=0;r<153;r++){
  const H=F[13][r], L=F[0][r];
  let nonH=false, nonL=false;
  for(let a=0;a<14;a++){
    check(F[a][r]===H || F[a][r]===L+45*a);
    nonH ||= F[a][r]!==H; nonL ||= F[a][r]!==L+45*a;
    B=Math.max(B,Math.abs(2*F[a][r]-13*r));
  }
  if(nonH&&nonL){mixed++;check(2*(H-L)%45!==0);}
}
const K=z=>[...new Set(F.map(f=>(702*Math.floor(z/153)+f[z%153])%45))];
for(let r=0;r<153;r++) for(let d=1;d<153;d++)
 for(const a of K(r)) for(const b of K(r+d)) for(const c of K(r+2*d)){
  tests++; check((a-2*b+c)%45!==0);
 }
check(mixed===85&&tests===87108&&B===680);
```

Why the source tests suffice: reduce a hypothetical square half-length h modulo 153. The residue check forces h=153v. When all cuts lie in a common column, mixed branches cannot cancel mod 45 by the first check. All three cuts on the same branch pull back to a square of half-length v (the constant branch uses prefix P at successive v-spaced cuts; the affine branch uses the prefixes shifted by one). This contradicts minimal h.
