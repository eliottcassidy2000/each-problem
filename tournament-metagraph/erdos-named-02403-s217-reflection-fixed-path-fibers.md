# S217 — Reflection-fixed Hamilton half-tilings: exact 16/64 branch and odd fibers

[Source S217](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45881) uses fixed Hamilton-path half-tilings and diagonal reflection plus converse. The exact branch law resolves the 16 and64 fixed-half counts in S216's source, while proving surjection onto EVERY self-converse tournament (and a stronger parity of fibers).

## Literal fixed words

Fix path 1→2→…→n in a labeled tournament. Free nonconsecutive upper-triangular bits x_ij (i<j−1) number D=binom(n−1,2). Their 2^D words surject onto ordinary classes by Rédei. Let reflection R reverse the path labels and take converse; on free bits this is the permutation (i,j)↦(n+1−j,n+1−i), without complement. Write n=2m+ε. The fixed free positions on the antidiagonal i+j=n+1 number f=m−1+ε (for even n central pair is consecutive and excluded). Free orbit count (D+f)/2=m(m−1)+εm. Therefore
**F(n)=2^[m(m−1)+εm] reflection-fixed half-tiling words.**
F(5)=16, F(6)=64, F(7)=512. The whole path word quotient by reflection contains (2^D+F(n))/2 orbits: n4=6, n5=40, n6=544, distinct from ordinary U4=4,U5=12,U6=56. The 64 here is the reflection-fixed path-word count, not S215's different quotient although the cardinality coincides at shifted size.

## Every self-converse class is represented, indeed every anti-involution has a symmetric path

Any reflection-fixed path word gives an anti-involution J mapping original path position i to n+1−i. Conversely any self-converse tournament has an anti-involution by S216 (odd power of an anti-automorphism), swapping paired vertices and possibly one fixed apex r.

Choose one representative from EACH pair: if n even choose the vertex beating its partner; if n odd choose the vertex beating the fixed r (anti reverses its pair's two contacts, exactly one choice). On these m representatives take any Hamilton path x1→…→xm by Rédei. Every last representative is suitable for the central join. Then
even: x1→…→xm→Jxm→…→Jx1;
odd: x1→…→xm→r→Jxm→…→Jx1
is a genuine Hamilton path, with all right-hand arcs correct by anti-reversal. It is J-reversed by construction. This proves surjection of the reflection-fixed word atlas onto self-converse classes, and fixes the odd midpoint at the unique branch root orbit.

There is a sharper parity statement. For every anti-involution J, the involution on the Hamilton path set sends path P to J(reverse(P)); fixed paths are exactly the J-reversed ones. Rédei's odd-path theorem gives H(T) odd for every tournament, and hence each fixed count H_J(T) is odd. In the labeled fixed-path presentation atlas, the full fiber over T has size h_T=H(T)/|Aut T|, also odd (automorphism group odd). Reflection preserves the fiber exactly for self-converse T. Therefore the reflection-fixed fiber f_T is odd for EVERY self-converse T, not just nonzero. This parity is intrinsic, and does not require a free action of anti-involutions.

The exact fiber formula is
f_T = [Σ_{J anti-involution of T} H_J(T)]/|Aut T|.
A fixed path determines its J uniquely by reversing positions, and each path presentation is identified by ordinary Aut(T). This resolves the correct class weighting: if non-self-converse pair {T,T^op}, reflection quotient contributes h_T words; for a self-converse T, it contributes (h_T+f_T)/2. Neither equals 1 in general.

## Why the identity anti-Burnside sector is precisely the half-word count

[S216 anti-Burnside](https://github.com/eliottcassidy2000/each-problem/commit/662e82a5a7f2a93dfcb8b6816c61949961fc0bad) gives SC(n)=∑_{λ odd of m}2^[2o(λ)+ε c]/zλ. Identity half-partition contribution is F(n)/m!. Hence F(n)/SC(n)~m!, an actual mean over self-converse classes, not a count of classes. In the ensemble of tournaments fixed by ONE named standard anti-involution (uniformly among 2^[m(m+ε)] independent bits), the mean H_J(T) is EXACTLY m!: a symmetric candidate path is specified by 2^m representative choices and m! orders; the m−1 inter-pair arc requirements and one central requirement use distinct independent half-bits, probability 2^(−m). Summing gives m!. The asymptotic self-converse-class mean and exact labeled anti-involution mean have the same leading term for this physical reason. They are not identical distributions.

## Exact small fibers

Canonicalizing every fixed free word through n7 gives:
```json
[
  {
    "n": 2,
    "words": 1,
    "classes": 1,
    "hist": {
      "1": 1
    }
  },
  {
    "n": 3,
    "words": 2,
    "classes": 2,
    "hist": {
      "1": 2
    }
  },
  {
    "n": 4,
    "words": 4,
    "classes": 2,
    "hist": {
      "1": 1,
      "3": 1
    }
  },
  {
    "n": 5,
    "words": 16,
    "classes": 8,
    "hist": {
      "1": 4,
      "3": 4
    }
  },
  {
    "n": 6,
    "words": 64,
    "classes": 12,
    "hist": {
      "1": 2,
      "3": 2,
      "5": 2,
      "7": 4,
      "9": 2
    }
  },
  {
    "n": 7,
    "words": 512,
    "classes": 88,
    "hist": {
      "1": 10,
      "3": 12,
      "5": 16,
      "7": 32,
      "9": 18
    }
  }
]
```
All fiber sizes odd, all counts agree with anti-Burnside (n6 SC12,n7 SC88). At n6 the 64 words distribute as 2 classes×1,2×3,2×5,4×7,2×9; no factor of the mean predicts a class's exact fiber. At n5 16 words distribute 4 classes×1,4×3. This is a distinct 64 chart from the 64 cross-sector words (S213) and the local/global layer seam quotient (S215).

```js
function perms(a){if(!a.length)return[[]];let R=[];for(let i=0;i<a.length;i++)for(let p of perms(a.filter((_,j)=>j!==i)))R.push([a[i],...p]);return R}
for(let n=2;n<=7;n++){let P=perms(Array.from({length:n},(_,i)=>i)),E=[],I=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){I[i][j]=I[j][i]=E.length;E.push([i,j])}
let orb=[],used=new Set,base=0;for(let i=0;i<n-1;i++)base|=1<<I[i][i+1];for(let [i,j] of E){if(j===i+1)continue;let a=I[i][j],b=I[n-1-j][n-1-i];if(used.has(a))continue;used.add(a);used.add(b);orb.push((1<<a)|(1<<b))}
let groups=new Map;let can=(m)=>{let z=Infinity;for(let p of P){let mm=0;for(let [k,[i,j]] of E.entries()){let a=p[i],b=p[j],v=m>>I[a][b]&1;if(a>b)v^=1;if(v)mm|=1<<k}z=Math.min(z,mm)}return z};for(let mask=0;mask<1<<orb.length;mask++){let m=base;for(let i=0;i<orb.length;i++)if(mask>>i&1)m|=orb[i];let k=can(m);groups.set(k,(groups.get(k)||0)+1)}let hist={};for(let v of groups.values()){if(v%2!==1)throw Error('parity');hist[v]=(hist[v]||0)+1}console.log({n,words:1<<orb.length,classes:groups.size,hist})}
```

## Cross-carrier roots

[S211 ordinary perspective break](https://github.com/eliottcassidy2000/each-problem/commit/d2ce9a76bba09e5bd2cfacd0fc48790755584db8), [S213 four-sector chart](https://github.com/eliottcassidy2000/each-problem/commit/31f228da962f8d218ea21eb2a7d150a9f02599ee), [S215 seam cube](https://github.com/eliottcassidy2000/each-problem/commit/19cba5b0fe75fbbeca7741d6ea48eaa49adc1c08), and [S216 anti-matrix](https://github.com/eliottcassidy2000/each-problem/commit/662e82a5a7f2a93dfcb8b6816c61949961fc0bad) show how apparently identical numerals are tied to different physical quotients. Parmenides's current rooted contractions and Germain's SCC birth grammar motivate choosing midpoint anchors first, then extending a half path. The exact surjection uses legal physical paths and parity of existing orientations, not a scalar cycle fit. Next: second moment of the J-reversed path count and explicit fiber construction across ordinal joins. No Chan–Pak or unrestricted A000568 shortcut is claimed.
