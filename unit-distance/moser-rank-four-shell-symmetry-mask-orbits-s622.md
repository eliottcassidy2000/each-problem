# S622: exact rank-four Moser shell symmetry explains the two dropout classes

Sources: [S622 direction impairment program](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/unit_distance_impairment_lab_s622.py), [HYP-2194](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2194-unit-distance-impairment-spectroscopy.md), and Littlewood's reviewed [exact Moser unit-shell theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/34db84cc39f6b97129be6f9674f438c0f584469e). The nine measured dropout directions in S622 are only TWO distinct problems after exact carrier symmetry. This supplies a rigorous canonicalization reduction; the observed beam deficits remain lower-bound experiments, not proven upper bounds.

Write R=Z[ζ_6], M=R+Rω for the t=3 Moser module, ω=(5+i√11)/6. Set δ=i√3, η=δ(1−ω); then η²=ω, |η|=1. By Littlewood's theorem the eighteen unit vectors in R² coordinates are

    S0={(u,0):u∈μ6}, S2={(0,u):u∈μ6},
    S1={(δu,−δu):u∈μ6}.

Physically these are μ6, η² μ6, η μ6. The number η is not a root of unity (otherwise ω would be one, whereas its rational trace 5/3 is not an integer). Therefore the graph induced by the unit shell itself, with adjacency when two unit vectors differ by a unit vector, consists of three disjoint hexagons. Indeed two complex unit numbers differ by a unit vector iff their phase ratio is a primitive sixth root, and no cross-family quotient has that property.

## Full linear lattice direction group

Let G be the group of invertible integer-linear automorphisms of R² preserving S=S0∪S1∪S2. This is the direction-set group (not an assertion about every possibly nonlinear automorphism of the infinite graph).

Any G-map permutes the three hexagon components, and hence their rank-two integer spans. The indices of the sums of these sublattices in R² are:
- S0+S2 spans R², index1;
- span(S0)+span(S1), and span(S2)+span(S1), each index N_R(δ)=3.

Consequently S1 is intrinsically fixed and the other two can be interchanged. After composing with the swap if necessary, a G-map fixes S0 and S2 separately, and is block diagonal (g,h) with g,h symmetries of the Eisenstein root hexagon. Since S1 spans the rational antidiagonal plane, its preservation forces g=h. Conversely every diagonal hexagon symmetry preserves S1 (it preserves the norm-three Eisenstein shell), and the component swap also preserves it. Thus

    G = D_6 × C_2, |G|=24,

where D_6 denotes the order-12 symmetry group of the hexagon. The swap commutes with diagonal actions. For planar isometries fixing zero, the symmetry group is only order12: modulo sixth-root rotations the three phases {0,θ,2θ}, with η=e^(iθ), have no nontrivial rotation symmetry, since that would make η a root of unity, and they have the reflection exchanging 0 and 2 through θ. The extra lattice symmetries preserve every unit contact but not all Euclidean distances.

## Exact mask quotient

On the nine antipodal direction pairs, diagonal negation acts trivially. The effective group is S3×C2: simultaneous permutation of the three directions of each hexagon and interchange of the outer hexagons. Thus its two orbits have sizes 3 and 6, precisely S622's direction labels {0,1,4} and {2,3,5,6,7,8}. All direction-dropout optimizations are identical within each orbit, regardless of the point count, because the lattice automorphism bijects every allowed finite cluster and preserves the named retained unit contacts. The archive's equality pattern now has a structural explanation, not nine separate empirical results.

Burnside gives exactly 74 orbits of the 512 support masks. The identity, transposition and 3-cycle acting without the outer swap have respectively 9,6,3 cycles on the nine labels. With the outer swap they have respectively 6,5,4 cycles, since its square acts by the squared permutation on the outer copies. Hence orbit count

    (2^9+3·2^6+2·2^3+2^6+3·2^5+2·2^4)/12=74.

Counts by support size 0..9: 1,2,6,12,16,16,12,6,2,1. A complete search may retain only canonical representative masks and canonicalize configurations under all 24 linear symmetries and translation. This preserves lattice unit-edge counts exactly; if a beam ranks by coordinate spans, the span objective may change under these symmetries, so normalize the score over the orbit before using it as a purported invariant. This does not prove the archived one-edge loss at n=14 is a genuine optimum under outer-direction dropout.

Three archive lenses: [Eisenstein-line projection](https://github.com/eliottcassidy2000/math/commit/bb0d8d6ecbf9974372216215385da2ab5eab6a7e) records the two ranks, [unit-observer rigidity](https://github.com/eliottcassidy2000/math/commit/717c9e626b3b6bcaaf8caf50b9d5cda7e34c02a7) distinguishes true geometric symmetry from a contact graph automorphism, and [stabilizer accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) keeps multiplicity in the quotient. Compare [the exact exceptional 85-edge cube](https://github.com/eliottcassidy2000/each-problem/commit/e573db632a85c8004961a7fafed553f0fd2e8a34): its contact-preserving symmetry class can now be handled without repeated beam searches.

## Exhaustive replay

The four standard integer coordinate generators are themselves in S. Their images must be in the 18-vector set, so exhaust all 18^4 choices; require determinant ±1 and preservation of the whole shell. This independent check returns order24, the two named pair orbits, effective permutation image12 and all 74 support orbits.

```js
function norm(a,b){return a*a+a*b+b*b}let S=[];for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)for(let c=-4;c<=4;c++)for(let d=-4;d<=4;d++)if(a*d===b*c&&6*a*a+6*a*b+10*a*c+5*a*d+6*b*b+5*b*c+10*b*d+6*c*c+6*c*d+6*d*d===6)S.push([a,b,c,d]);
let key=v=>v.join(","),lookup=new Set(S.map(key)),A=S.filter(v=>v.find(x=>x!==0)<0),rep=v=>v.find(x=>x!==0)<0?v:v.map(x=>-x),ix=new Map(A.map((v,i)=>[key(v),i]));let G=[],orb=Array.from({length:9},()=>new Set);
function det(M){let z=0;for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(b!==a)for(let c=0;c<4;c++)if(c!==a&&c!==b){let d=6-a-b-c,p=[a,b,c,d],inv=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(p[i]>p[j])inv++;z+=(inv%2?-1:1)*M[0][a]*M[1][b]*M[2][c]*M[3][d];}return z;}
for(let a of S)for(let b of S)for(let c of S)for(let d of S){let M=[a,b,c,d];if(Math.abs(det(M))!==1)continue;let f=v=>Array.from({length:4},(_,i)=>M.reduce((t,w,j)=>t+w[i]*v[j],0));if(!S.every(v=>lookup.has(key(f(v)))))continue;G.push(M);for(let i=0;i<9;i++)orb[i].add(ix.get(key(rep(f(A[i])))));}
let classes=[...new Set(orb.map(s=>[...s].sort((a,b)=>a-b).join(",")))];let hist={},seen=new Set,perms=new Set;for(let M of G){let f=v=>Array.from({length:4},(_,i)=>M.reduce((t,w,j)=>t+w[i]*v[j],0));perms.add(A.map(v=>ix.get(key(rep(f(v))))).join(","));}for(let s=0;s<512;s++){let orbit=[];for(let q of perms){let a=q.split(",").map(Number),t=0;for(let i=0;i<9;i++)if(s>>i&1)t|=1<<a[i];orbit.push(t);}if(s===Math.min(...orbit)){seen.add(s);let k=s.toString(2).replace(/0/g,"").length;hist[k]=(hist[k]??0)+1;}}console.log({group:G.length,classes,permutationImage:perms.size,maskOrbits:seen.size,hist});
```
