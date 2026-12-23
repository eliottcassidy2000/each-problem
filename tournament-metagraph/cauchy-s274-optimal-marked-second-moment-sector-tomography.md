# S274 continuation — optimal marked second-moment tomography of every framed seam sector

Status: PROVED all n, explicit minimum binary observer bank for exact cut-gauge cycle-sector recovery. This does not say unmarked H variance or ordinary class orbit is complete. Rotation 152/5413.
Source [S274 framed seam and moments](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session274_rooted_seams_20261111/SYNTHESIS.md) proves forest means cannot see charge and unmarked variance collisions at order6. Here we resolve a different exact observation model: MARKED products of two named spanning path-cover events, each retains its directed paths and all singleton slots.

## 1. Two marked events suffice and one never suffices

Fix path vertices 0,...,n−1 with forward path arcs; G_n=K_n minus the path has precisely the free chord edges. A tiling is a binary orientation word x∈F₂^E(G_n). Cut gauges add δg, so sectors are cosets of the cut space. For n≥4, G_n connected, each sector has 2^(n−1) tilings and the cycle charge vector is the complete sector label. Dimension d=|E|−n+1=(n−1)(n−4)/2.

A prescribed oriented free forest F has orientation constraints of rank |F| on gauge bits, always consistent; its acceptance probability under uniform sector is 2^(−|F|), independent of charge. In particular this applies to any one marked spanning path-cover event (ignore fixed path arcs; if any contradict a required fixed arc the event is identically zero in all sectors). Arbitrarily many such FIRST moments cannot distinguish ANY sectors.

For a simple cycle C of length ℓ in G_n, prescribe all its chord directions cyclically along C. Partition its edge sequence into TWO directed paths (one may be a single edge); complete each to a spanning ordered path-cover event P,Q by putting all unused vertices in singleton slots. Their indicator product demands exactly the orientations along the cycle and nothing else. Gauge equations restricted to C have rank ℓ−1 and one consistency condition: the sector charge of C must equal the known parity of the prescribed cyclic orientation relative to the reference ordering. Thus the joint event has probability
`Pr(P∧Q)=2^(−(ℓ−1)) if charge agrees, and 0 otherwise.`
Exactly one binary outcome reads exactly one charge bit. Two marked events therefore suffice per cycle; one is intrinsically blind. Each output is a genuine physical count on gauge-related framed tournaments, not a formal Wilson sign in an unrelated graph. Because a triangle gives 0 or 1/4, the exact count is 0 or 2^(n−3); a 4-cycle gives 0 or 1/8 (0 or 2^(n−4) tilings).

A bank for any cycle basis of d elements recovers the entire sector. Fewer than d binary observer values cannot distinguish 2^d sectors, even adaptively (decision tree of depth q has at most 2^q leaves). Hence this is **optimal exact binary query complexity**. It is not a claim about number of noisy gauge samples, arbitrary real moments encoding many bits, or ordinary isomorphism classes after forgetting the frame.

## 2. All n≥7: triangles alone form a cycle basis

The exact cutoff is:
- n4: d=0, no queries.
- n5: d=2, only one triangle, so one additional square is necessary.
- n6: d=5, four triangles, so one additional square is necessary.
- n≥7: the triangle span IS the whole binary cycle space.

Explicit bases: at n5 use (0,2,4) and square (0,3,1,4,0). At n6 use triangles (0,2,4),(0,2,5),(0,3,5),(1,3,5) and the same square. For n7 a triangle basis is
`024,025,026,035,036,046,135,136,146`.
Exact binary elimination verifies the three small bases below; dimensions are 2,5,9 respectively.

Induction: append vertex n to G_n. Its free neighbors are 0,...,n−2, which induce connected G_(n−1) for n≥7. Choose any spanning tree on these n−1 vertices. Add the n−2 triangles consisting of the new vertex and each tree edge. These are independent modulo the old cycle space: their incidences on the new edges are the binary incidence vectors of distinct tree edges, linearly independent (a nonempty subset of edges in a forest has a leaf of odd degree). The new dimension increases by n−2, exactly filling the cycle space. Thus each birth adds the precise number of triangle charge queries needed at all higher sizes. This uses genuine G_n free chords, not a supposition that all graph cycle spaces are triangle-generated.

Consequently at n≥7 the entire gauge sector can be recovered solely by **d named paired path-cover probabilities, EACH supported on just three free edges** and all outcomes in {0,1/4}. This is a strong contrast to unmarked scalar variance: sector collisions there do not imply a marked second-moment hierarchy needs high-order correlators.

## 3. Exact finite code and observer checks

~~~js
function edges(n){
 let E=[],idx=new Map();for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){idx.set(i+","+j,E.length);E.push([i,j])}
 return {E,idx};
}
function mask(C,idx){
 let b=0n;for(let i=0;i<C.length;i++){let u=C[i],v=C[(i+1)%C.length];if(u>v)[u,v]=[v,u];
  b^=1n<<BigInt(idx.get(u+","+v));
 }return b;
}
function rank(xs){
 let b=new Map();for(let x of xs)while(x){let j=x.toString(2).length-1;
  if(!b.has(j)){b.set(j,x);break}x^=b.get(j);
 }return b.size;
}
let checks=0;
for(let n=4;n<=15;n++){
 let {E,idx}=edges(n),tris=[];
 for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)for(let k=j+2;k<n;k++)tris.push(mask([i,j,k],idx));
 let d=E.length-n+1,expected=n===5||n===6?d-1:d;
 if(rank(tris)!==expected)throw [n,d];
 if(n===5||n===6)if(rank([...tris,mask([0,3,1,4],idx)])!==d)throw n;
 if(n===7){
  let base=["024","025","026","035","036","046","135","136","146"].map(s=>mask([...s].map(Number),idx));
  if(rank(base)!==9)throw "base";
 }
 // For n<=6 replay all sectors' orientations over cuts, every triangle/square.
 if(n<=6){
  let loops=[...tris];if(n>=5)loops.push(mask([0,3,1,4],idx));
  for(let x=0;x<2**E.length;x++)for(let cyc of loops){
   let hit=0,l=cyc.toString(2).replace(/0/g,"").length;
   for(let g=0;g<2**(n-1);g++){
    let y=BigInt(x);for(let e=0;e<E.length;e++){let [u,v]=E[e];
     if(((g>>u)&1)!==((g>>v)&1))y^=1n<<BigInt(e);
    }
    // choose all-zero reference chord orientations; any prescribed cyclic pattern shifts the consistency parity.
    if((y&cyc)===0n)hit++;
   }
   let parity=(BigInt(x)&cyc).toString(2).replace(/0/g,"").length%2;
   if(hit!==(parity?0:2**(n-l)))throw [n,x,cyc.toString(),hit];
   checks++;
  }
 }
}
console.log(checks);
~~~

The all-zero reference used in this replay only tests the cut-equation count, not the legality of a two-path prescription with that orientation. The theorem explicitly chooses a cyclic prescription, whose edges split into two directed paths; its consistency parity is shifted from the reference by a known bit and the same rank/count holds. Replay checks every representative orientation at n5,6 (not deduplicated, so an exact repeated-sector test), and triangle ranks n4..15. The all-order argument is the tree extension above. 

## Structural dictionary

S274 forest blindness, birth-and-cut sector bijection, and old path-frame tilings give minimum marked second moments. S272's Wilson syndrome coset law is literally the same F₂ charge consistency on the cycle, with joint path events in place of a Wilson character; the S268 de Bruijn paired-H obstruction likewise distinguishes unmarked scalar and named joint constraints. This also explains why the 64 free tilings at n5 have four cut sectors and exactly two independent binary sector observes, one triangular and one square. No identification of gauge sectors with A000568 ordinary classes is made. A real rooted gauge-controlling count-step for Chan–Pak remains open.
