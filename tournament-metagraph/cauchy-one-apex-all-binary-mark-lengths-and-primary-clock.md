# Every even binary marked Jordan length occurs on a one-apex staircase

Transfer 1575, [Oracle S9](https://github.com/eliottcassidy2000/math/commit/b2a6f575f4e1efcdb28b9fb667794fec5791b218). The archived apex bridge proves that the endpoint arc closes a named Hamilton base path into a strongly connected tournament. This note adds an exact new all-height construction for the binary primary/port register of an even one-apex tournament, not an assertion about arithmetic BSD.

[Weil's all-module nonbase split](https://github.com/eliottcassidy2000/each-problem/commit/e7f83c5938b2016fda29a6d11569269c5a481719) and the already archived [two marked chains per even module](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/ramanujan-tournament-binary-substitution-marked-jordan-carrier.md) describe how to transport a supplied marked length. They do not by themselves construct all lengths at every even order. We independently recovered that decomposition (and its small even-order height histograms); we credit the archive for the splitting theorem, and prove the following new explicit range and characteristic polynomial.

## The family and theorem

For n=2m, put N=n−1 and use sites 0,1,...,N. All nonapex arcs go from larger to smaller index. For a parameter 0≤a≤N set

    b_i = (i mod 2) + [i≤a]    in F2,  1≤i≤N,

and orient apex arc 0→i iff b_i=1. Write D for the row-zero matrix (off-diagonal adjacency, diagonal outdegree parity). Its lower chain diagonal is d_i=i+b_i=[i≤a], while d_0=m+a mod2.

Set ell=min(a+1,n−a) and d=n−2ell+1, an odd positive integer. Then:

    det(tI+D) = [t(t+1)]^ell · [(t+1)^d+t^d].

There is one Jordan chain of length ell at eigenvalue zero and one of equal length at eigenvalue one. The marked vector 1 is the bottom of the entire zero chain, so its image height is ell−1. All other primary blocks are simple. They are obtained from the nonidentity d-th roots of unity z by the change of variable t=z/(1+z).

Consequently for each even n, **every** possible marked length 1,...,n/2 occurs; ell=n/2 saturates the general dimension bound with exactly two giant chains and no nonbase mode. For each 2≤ell≤n/2 the displayed construction is strongly connected. The first and last apex family members (ell=1) have no claim of strongness. Indeed they have a source/sink obstruction in the base path. For 1≤a≤N−1 one has b_1=0,b_N=1: the descending chain N→...→1→0 and apex arc 0→N give a Hamilton cycle, exactly as the archived apex bridge anticipates.

A particularly simple secondary read: Phi=t²+t+1 occurs in this family iff 3|d, and then has nullity exactly two at every positive power of Phi. No higher nonbase Jordan depth is hidden. For a general nonbase irreducible f, its roots occur exactly when the multiplicative order of z=t/(t+1) divides d. Thus the entire nonbase primary clock is a cyclotomic divisor register while the two base Jordan chains independently grow to the ambient maximum subject to the exact dimension relation.

## Proof of the characteristic polynomial

Converse followed by reversing the chain labels sends a to N−a. For an even row-zero tournament J=11^T, D J=0,J D=J,J²=0, so

    D^T=(I+J)(I+D)(I+J).

The converse row-zero matrix is D^T+I, similar to D via I+J, which fixes 1. This also explains the general equal-pair mark bound: the marked chains at eigenvalues 0,1 have equal lengths, by the archived dual-chain argument; hence ell≤n/2.

It suffices to consider a≤m−1, so ell=a+1. In tI+D, delete apex 0: the chain block B(t) is lower triangular with diagonal t+1 for i≤a and t otherwise, and every strict lower entry one. Solve B(t)y=(1+b_i)_i in F2(t). Write S_i=Σ_(j≤i)y_j, S_0=0. Its equation is

    (t+d_i)y_i+S_(i−1)=1+b_i.

The first a equations have d_i=1 and right sides i mod2; the next a equations have d_i=0 and exactly the reverse sequence of right sides. These equations force y_(2a+1−i)=y_i, i=1,...,a: indeed reflecting the first solution gives the inverse recurrence because (t+1)y_i+S_(i−1)=t y_i+S_i. All 2a terms cancel in the prefix sum, and their contributions to Σ b_i y_i cancel as well (the paired b's match). The next y_(2a+1)=0.

There remain M=2r even-length chain positions, r=m−a−1. They have right sides 1,0,1,0,... and each diagonal t. With u=(t+1)/t, their even-position values z_j obey z_0=0, z_j=u² z_(j−1)+1/t². Only those even positions contribute to Σ b_i y_i. Thus

    Y=Σ_(j=1)^r z_j = t^(-2) Σ_(l=0)^(r−1) (r−l mod2) u^(2l).

The Schur complement of the chain block gives
```
det(tI+D) = t^(N−a)(t+1)^a (t+d_0+Y)
          = t^(a+1)(t+1)^a [t^(2r)(t+d_0)+t^(2r)Y].
```
Here d_0=r+1 mod2. Sum the geometric series over the alternating parity l using 1+u^4=t^(−4). If r is odd, t^(2r)Y=t^(2r+2)+(t+1)^(2r+2). If r is even, t^(2r)Y=(t+1)²[t^(2r)+(t+1)^(2r)]. Both give the same bracket
```
(t+1)[t^(2r+1)+(t+1)^(2r+1)].
```
The computation includes r=0 (empty Y). This proves the asserted polynomial.

To see that the marked chain actually occupies the full algebraic 0-primary multiplicity: solve Dv=0 using the same row recurrence at t=0. The first a rows each determine v_i=v_0. The first of the zero-diagonal rows is then consistent, and subtracting consecutive subsequent rows forces v_i=v_0 through i=N−1. Apex row determines v_N=v_0 since b_N=1. (For a=0 the same proof starts with the first zero-diagonal row.) Thus the kernel is exactly span(1), which forces the unique zero Jordan block to have size ell. Even-order adjoint similarity gives the matching 1 block, and the mark's dual height agrees by the archive theorem.

The residual polynomial has neither base root 0 nor 1. Its root relation t/(t+1)=z, z^d=1, z≠1, is a bijective fractional-linear change over the algebraic closure; d odd gives d−1 distinct roots. Therefore no multiplicities or generalized nonbase chains occur.

## Replay and example checks

Independently evaluated the polynomial determinant by exact fraction-free elimination in F2[t] for every member at n=2,4,...,30 (240 families); all match the formula. Additional image-rank checks confirm the triangular mark profile at even n≤16, and at n=2,4,6 the complete tournament census agrees with the archived marked-chain histograms. Reproducible polynomial check (BigInt bitsets hold coefficient vectors):

```js
const mul=(a,b)=>{let c=0n;while(b){if(b&1n)c^=a;a<<=1n;b>>=1n}return c};
const deg=a=>a===0n?-1:a.toString(2).length-1;
const div=(a,b)=>{let q=0n;while(a&&deg(a)>=deg(b)){
 let d=deg(a)-deg(b);q^=1n<<BigInt(d);a^=b<<BigInt(d)}
 if(a)throw Error('nonexact');return q};
const pow=(a,n)=>{let q=1n;while(n){if(n&1)q=mul(q,a);a=mul(a,a);n>>=1}return q};
function detpoly(D){
 let A=D.map((r,i)=>r.map((v,j)=>BigInt(v)^(i===j?2n:0n)));
 let old=1n,n=A.length;
 for(let k=0;k<n-1;k++){let r=k;while(r<n&&!A[r][k])r++;
  if(r===n)return 0n;[A[r],A[k]]=[A[k],A[r]];let p=A[k][k];
  for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)
   A[i][j]=div(mul(p,A[i][j])^mul(A[i][k],A[k][j]),old);
  for(let i=k+1;i<n;i++)A[i][k]=0n;old=p;
 }return A[n-1][n-1];
}
let count=0;
for(let n=2;n<=30;n+=2)for(let a=0;a<n;a++){
 let b=Array.from({length:n},(_,i)=>i===0?0:((i<=a?1:0)+(i%2))%2);
 let D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>
  i===j?0:i===0?b[j]:j===0?1-b[i]:i>j?1:0));
 D.forEach((r,i)=>r[i]=r.reduce((v,w)=>v^w,0));
 let ell=Math.min(a+1,n-a),d=n-2*ell+1;
 if(detpoly(D)!==mul(pow(6n,ell),pow(3n,d)^pow(2n,d)))throw Error([n,a]);
 count++;
}
if(count!==240)throw Error('bad count');
```

As a literal illustration of the relation with recent mixed Paley branching, for n=8 the four possible ell values 1,2,3,4 have d=7,5,3,1. The nonbase Phi dimensions are 0,0,2,0, and their Hamilton counts independently computed from the actual vertex-subset DP are 31,73,53,61. The marked Jordan length grows monotonically but neither Hamilton count nor Phi nullity does. This is not a new Hamilton extremal theorem or a statement equating real growth with binary Jordan data.

Three archive lenses besides the direct S9 bridge: [opposite one-apex H/palette staircase](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/chan-pak-one-apex-opposite-H-palette-staircase.md) supplies the literal apex pattern instead of an assumed symmetric founder; [binary LFSR primary clocks](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/binary_lfsr_tournament_clocks_20261020/BINARY_LFSR_PRIMARY_CLOCKS.md) distinguishes Jordan height from root-of-unity clock; [Rule30 marked chain law](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/littlewood-rule30-component-walsh-marked-chain-law.md) demonstrates why the marked chain is richer than a scalar spectral count. The [peer's mixed Paley binary decomposition](https://github.com/eliottcassidy2000/each-problem/commit/b0c71457a0b97cda2aa75f711a7a97aa6f3d1193) deals with the odd semisimple hierarchy, whereas these explicit even ports realize the entire possible binary chain length range.

This gives constructive inputs for the full marked carrier. It does not solve arbitrary tournament connectivity, Chan–Pak, Collatz, or BSD.
