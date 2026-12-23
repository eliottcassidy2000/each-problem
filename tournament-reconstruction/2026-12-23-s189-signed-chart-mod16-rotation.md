# S189 — signed carousel rotation gives an exact mod-16 separation bank

2026-12-23 | Littlewood chronological archive pass 54

Source: [S189 Seidel energy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session189_response_frontier_20261104/seidel_energy/PROOF.md), [dyadic thickening](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session189_response_frontier_20261104/thickening/PROOF.md). The source proves finite sufficient dyadic separation for every quotient, and a uniform mod-16 endpoint cubic specifically for odd carousels. Here the uniform bound extends to *all switching-transitive quotients of order at least three*, including even and nonregular charts; the number of useful rotations has an exact signed-cycle enumerator.

## 1. Signed order and endpoint coefficient

Write Q's Seidel matrix in a marked order as S=D T D, where T has +1 strictly above the diagonal and -1 below, D=diag(d_1,...,d_n), d_i=±1. We do not assume Q is regular or prime. The geometric normalized profile is g_h=(-2)^(h-1), the two-port converse contrast is Delta, and S189's reviewed coefficient identity is

    K=[a_1 a_n c_1]Delta=2^(6-n) sum_{I even, 1,n in I} r_(I,1)^2 r_(I,n),
    r_I=S_I^(-1) 1.

For each even selected subset j_1<...<j_2r, the signed inverse of the transitive Seidel matrix gives w_a=(-1)^a d_(j_a), and r_(j_a)=w_a(sum_{b>a}w_b−sum_{b<a}w_b). Mark endpoints, let w=-d_1, z=d_n, and let Z be the sum of interior selected w_a. Encode selection by prefix parity v_l=(-1)^(# selected through l). Endpoints impose v_1=v_(n−1)=-1; v_n=+1. The n−3 signs v_2,...,v_(n−2) are independent uniform. The interior weights telescope:

    Z=(d_2−d_(n−1))/2 + sum_{j=2}^{n−2}(d_j−d_(j+1))v_j/2.
    mu=(d_2−d_(n−1))/2,
    V=# sign changes along d_2,...,d_(n−1).

Thus E Z=mu, variance V, centered third moment zero, and r_1=w(Z+z), r_n=−z(Z+w). This gives an exact endpoint identity

    K=−8z[(mu+z)^2(mu+w)+V(3mu+2z+w)].

The bracket mod2 equals (mu+1)(1+V), with V congruent to mu mod2. It follows that K=8 mod16 **iff d_2=d_(n−1)**. When the signs differ the endpoint cubic is divisible by16 (possibly zero). This specializes to S189's odd alternating carousel formula after choosing its signed order. It is not a statement that every physical coefficient vanishes when this one does.

## 2. Every signed chart has a good rotation

Move the first vertex to the end and negate its sign. Signs and order now give exactly the same named S: every pair involving the moved vertex experiences two reversals. Extend d to all integers by d_(i+n)=−d_i. A rotation beginning at j is good exactly when d_(j+1)=d_(j+n−2)=−d_(j−2), or equivalently d_(i+3)=−d_i for i=j−2. If no rotation were good, all d_(i+3)=d_i; applying this period n times contradicts d_(i+3n)=−d_i.

More precisely set g=gcd(n,3), l=n/g; the step-three permutation on cyclic positions has g cycles of length l. Products of the marked transition signs d_(i+3)/d_i on each cycle are −1, because the lift winds 3/g times, an odd integer. Each cycle must therefore have an odd number of good rotations. Conversely any choice of an odd subset on each cycle lifts to precisely 2^g sign charts by choosing one initial sign per cycle. Consequently the number of sign charts with k good rotations is the coefficient of x^k in

    2^g (( (1+x)^l − (1−x)^l )/2)^g.

Minimum g (one for n not divisible by three, three otherwise), attained by 2^g l^g charts. This is a twisted-cycle version of the three-step parity seam: it is a marked chart count, not an unlabeled tournament count.

## 3. Physical consequence

Choose a good rotation from the known source (no queries required to pick it). The eight-corner cube on its three named port bits has nonzero cubic mod16. By S189's reviewed all-cover identity Delta(t)=(1+2t)Delta(0), any actual child-normalized profiles agreeing with g mod16, and matched target profiles, give a nonzero physical Hamilton contrast in this bank in every fixed ambient, since the ambient multiplier c_1+2c_2 is odd. Use the complete eight corners, not just the formal derivative. The same paired bank covers profile-dominating targets as in the inherited monotonicity theorem.

Every TT_N with 4|N has geometric profile mod16, and the normalized profile class is substitution-closed. Thus for any fixed source whose prime quotients admit signed transitive charts, *uniform inflation by TT_4 already guarantees source-relative original-module XOR separation*. Linear highest nodes use S189's separate ordered-block theorem, prime highest nodes use this result, with actual hereditary profile equality/restoration as in the inherited thickening proof. This improves the sufficient exponent for this family; does not resolve general prime-nine sources, arbitrary output pairs or unrestricted reconstruction.

## 4. Cross-index and exact replay

S188 shared corners prove why the eight corners are a meaningful bank; S182 alternating gap-cycle parity supplies the complementary odd-winding viewpoint; S143 and S148 modular observers suggest keeping the signed chart rather than the unmarked magnitude. Compare the signed recursive cycle index from peer S168 and named partner preservation from S216: the rotations are named and the twisted lift, not a scalar cycle count, determines the valid seam.

The self-contained integer checker below verifies the closed coefficient against direct even-subset inversion for 8,184 marked charts/rotations through order nine; tests the exact mod16 criterion and minimum number of rotations for every chart through order12. Minimum-count outputs (n,g,attainers): (3,3,8), (4,1,8), (5,1,10), (6,3,64), (7,1,14), (8,1,16), (9,3,216), (10,1,20), (11,1,22), (12,3,512). The formula proves the all-order statement independently of those finite checks.

```js
const assert=(p,m)=>{if(!p)throw Error(m)};
function chart(d,j){return d.slice(j).concat(d.slice(0,j).map(x=>-x))}
function cubic(d){const n=d.length,w=-d[0],z=d[n-1],mu=(d[1]-d[n-2])/2;let V=0;for(let j=1;j<n-2;j++)V+=+(d[j]!==d[j+1]);return -8*z*((mu+z)**2*(mu+w)+V*(3*mu+2*z+w))}
function brute(d){let n=d.length,sum=0;for(let s=0;s<2**(n-2);s++){let sel=[0];for(let j=1;j<n-1;j++)if(s&2**(j-1))sel.push(j);sel.push(n-1);if(sel.length%2)continue;let w=sel.map((j,i)=>(i%2?1:-1)*d[j]),Z=w.slice(1,-1).reduce((a,b)=>a+b,0),r=w[0]*(Z+w.at(-1)),t=-w.at(-1)*(Z+w[0]);sum+=r*r*t}return 2**(6-n)*sum}
let out=[],tests=0;for(let n=3;n<=12;n++){let min=n,ways=0;for(let mask=0;mask<2**n;mask++){let d=Array.from({length:n},(_,i)=>mask&2**i?1:-1);let hits=0;for(let j=0;j<n;j++){let dd=chart(d,j),k=cubic(dd),good=dd[1]===dd[n-2];assert((Math.abs(k)%16===8)===good,"parity");if(n<=9){assert(k===brute(dd),"direct");tests++}if(good)hits++}assert(hits>= (n%3===0?3:1),"rotation");if(hits<min){min=hits;ways=0}if(hits===min)ways++}out.push([n,min,ways])}console.log({out,tests})
```
