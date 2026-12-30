# The five-cone spread is isotropic, its action is faithful on five labels, and every pair has rank five

2026-12-30. Extends [Euler's exclusion of complete complementary graph](https://github.com/eliottcassidy2000/each-problem/commit/7b8c0c97f2ef5b733864f7bf262c25da9ab6b6d0) in the r=6 exceptional branch of [the four-cone exclusion](https://github.com/eliottcassidy2000/each-problem/commit/73eabf88ed907be0ddfd51fee029481dcc448a0d). The cone charts form a spread of five disjoint binary lines. Transitivity on fifteen physical contacts and the alternating duad polarity are used. This is an exact further polar constraint, not the missing line witness.

## 1. Homogeneous isotropic type
All five cone labels are transitive, because each of the fifteen transitive contacts belongs to exactly one. Therefore their binary isotropy type is constant. An elementary complete enumeration of the 56 spreads in PG(3,2), with any nondegenerate alternating form, gives the distribution of isotropic line counts
    1:30, 3:20, 5:6.
In particular no spread consists of five nonisotropic lines. Thus the cone spread is one of the six isotropic spreads. Under the established S6 duad polarity, these isotropic lines are the perfect matchings (synthemes) of K6, and a spread of them is an actual one-factorization of K6. This yields the stronger faithful group constraint below.

## 2. Faithful action on the five matching labels

The stabilizer of this spread inside the polarity action on duads is the group of permutations of six labels preserving the five matchings setwise. Its kernel on the five matching labels acts freely on the six labels: an element fixing one vertex fixes its neighbor in each of the five colored matchings, hence all vertices. Thus kernel order divides six.

An order-two nonidentity in the kernel would be a fixed-point-free involution on six vertices, with three fixed edges. Any invariant perfect matching on six vertices contains an odd number of fixed edges (other edges occur in pairs). Since the five matchings partition all fifteen edges, they would require at least five fixed edges, impossible.

An order-three nonidentity would have two 3-cycles on the six labels. An invariant matching necessarily joins these cycles (otherwise a matching on an odd triple would be impossible), with its equivariant bijection determined by one of three shifts. This gives only three possible invariant matchings, not five. Cauchy's theorem now excludes every nontrivial kernel. The action on the five cone labels is faithful.

Because the original Galois image is transitive on fifteen contacts, its order is divisible by 15. The faithful five-label action thus has an element of order three (and is transitive on the five). In particular it cannot preserve a pentagon graph, whose automorphism group has order ten.

## 3. Complementary normal-pair graph is empty

As in Euler's proof, if all pairs of three-normal spaces U_i are complementary, polar symmetry places each apex v_i in the kernels of the other four U_j. Taking a normalized covector on each U_j gives an identity evaluation matrix on the five vertices, so they are independent; four independent vertices cannot fit into one three-dimensional kernel. The complementary-pair graph is Galois-invariant and regular on five vertices. Every regular simple graph on five vertices has even degree 0,2 or4. Degree four was excluded by Euler. Degree two is a pentagon, excluded by the faithful order-three action. Hence there are NO complementary pairs.

For disjoint binary label lines, the nine two-term evaluations on actual parent nodes bound the six-normal rank below by five, as in [the Petersen Morin argument](https://github.com/eliottcassidy2000/each-problem/commit/341f7873d049baed95b8e1432039563aabefb6ee). Thus ALL ten pairs have rank exactly five, each common covector is a genuine new polar line. The pure two-cube branch obtained from complementary pairs is entirely absent in this actual transitive spread case.

There is also a geometric strengthening of the field budget: the three outside nodes of each cone chart have binary labels given by the annihilator of its line. Since the line is isotropic this annihilator is itself under the alternating polarity identification. Thus the five cone labels simultaneously give a stable partition of the fifteen parent singular nodes into five actual triples. Over the literal field E of degree five, the chosen triple is a supplied singular-orbit input (or it splits into smaller seeds), and the reviewed relative three-orbit decision/witness compiler applies. A negative E decision excludes a Q-point of X. A positive E decision alone does NOT descend a point from degree five. We still need an E-line or another geometric converter, using in particular the four common polar lines inside each U_i.

## Exact finite binary replay
```js
let L=[];for(let a=1;a<16;a++)for(let b=a+1;b<16;b++){let c=a^b;if(c>b)L.push([a,b,c])}
let hist={};
function go(i,mask,S){
 if(S.length===5){
  let iso=S.filter(i=>{let [a,b]=L[i];return !((((a&1)*((b>>1)&1)+((a>>1)&1)*(b&1)+((a>>2)&1)*((b>>3)&1)+((a>>3)&1)*((b>>2)&1)))%2)}).length;
  hist[iso]=(hist[iso]||0)+1;return;
 }
 for(let j=i;j<L.length;j++){let m=L[j].reduce((v,x)=>v|(1<<x),0);if(!(mask&m))go(j+1,mask|m,[...S,j]);}
}
go(0,0,[]);if(hist[1]!==30||hist[3]!==20||hist[5]!==6||Object.keys(hist).length!==3)throw Error("spread census");console.log(hist);
```

Sources: [PG(3,2) spread census in Coq](https://www.researchgate.net/publication/357553015_Spreads_and_Packings_of_PG32_Formally) (the 56 unmarked spreads; the isotropic distribution above is separately replayed).
Three distinct archive lenses:
- [Hoffman–Singleton six optimal-bank addresses as five K6 matchings](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hoffman-singleton-optimal-bank-six-edge-one-factorization.md): the colored six-label matching action has literal information, not merely a quintic count; faithfulness here follows from its matching constraints.
- [First-25 spread target returns and F4²](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/first25_spread_target_returns_20261116/README.md): the five triples of the Petersen switching observer explicitly form the isotropic spread; the cone spread is the same finite geometry in a new physical carrier, not evidence about Fermat primality.
- [E8 rooted tangent spread 63-register](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/nemenyi-e8-rooted-63-tangent-spread-score-quadric.md): a marked semilinear coordinate action must distinguish actual kernels from abstract orthogonality; here faithful spread action eliminates a putative pentagon of complementary polar pairs.
