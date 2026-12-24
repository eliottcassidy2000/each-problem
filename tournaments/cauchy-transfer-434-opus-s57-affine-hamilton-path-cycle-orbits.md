# Opus S57 transfer: full affine symmetry orbits for Hamilton paths AND cycles

Historical source https://github.com/eliottcassidy2000/math/commit/24a89e243443a360ad3c549dddf127c48e64cc15, which classified translation path orbits under dihedral reflection. We extend it to the entire affine automorphism/anti-automorphism group and the directed Hamilton-cycle action. Use the prime symmetry classification from https://github.com/eliottcassidy2000/each-problem/commit/c24ea2c655164f0dd5f9b386a985a7ae7b703a8d.

Let p=2d+1 prime, S skew, multiplier stabilizer M of odd order m, H directed Hamilton paths and C directed Hamilton cycles (cycles modulo cyclic rotation). The extended group of order 2pm acts on both by ordinary maps for automorphisms and composing anti-automorphisms with reversal of the word. Let F be the number of reflection-fixed Hamilton paths for negation, G the number of reflection-fixed Hamilton cycles. Then
    # affine extended path orbits = (H+pF)/(2pm),
    # affine extended cycle orbits = (C+(p−1)d+pG)/(2pm).
The number of self-paired ordinary Aut(T) path orbits is F/m, with all other ordinary orbits paired. The extra (p−1)d in the cycle formula is exactly the arithmetic-progression cycle contribution; do not apply a free-path count to cyclic words.

Proof: no nonidentity ordinary vertex permutation fixes a Hamilton word. An anti-permutation fixes a word only if its square is identity; in the affine coset the only such elements are the p reflections of slope −1. They are conjugate by translations. Burnside yields the path formula. For cycles, an ordinary automorphism fixing a cyclic word must rotate its positions; its order therefore divides p. The nonidentity such maps are exactly the p−1 nontrivial translations. A directed Hamilton cycle stabilized by a nontrivial translation is a step-constant cycle, with d possible steps in S. To see this, identify its cyclic successor map on vertices: commuting with a translation generator forces this map to be z↦z+s. A nonidentity affine multiplier has order coprime to p, so cannot fix a cyclic word. An anti-map fixing a cycle has square an ordinary element that fixes it, but the square of an affine map with nonunit slope has order dividing m. Hence again only the p reflections contribute. Burnside now gives the cycle formula. Distinct reflections cannot fix the same path (their product is a nonidentity translation); since ordinary path orbits are free of size pm, comparing fixed path counts proves F/m self-paired ordinary orbits.

Exact half-transversal construction: fix the central vertex 0 and choose one vertex from each ± pair {i,−i}, 1≤i≤d. A legal path 0→v1→...→vd through these choices gives exactly one reflection-fixed Hamilton path (-vd,...,-v1,0,v1,...,vd). The same choices give a reflection-fixed Hamilton cycle (0,v1,...,vd,−vd,...,−v1) iff vd→−vd, equivalently −2vd∈S. Thus compute a single DP over pair subsets and last signed endpoint, then obtain F by summing all terminal counts and G by the extra literal middle-edge read. There is no need to enumerate full paths or cycles.

Independent exact values:
[
  {
    "p": 7,
    "I": {
      "F": 9,
      "G": 5
    },
    "P": {
      "F": 9,
      "G": 6
    }
  },
  {
    "p": 11,
    "I": {
      "F": 181,
      "G": 103
    },
    "P": {
      "F": 185,
      "G": 85
    }
  },
  {
    "p": 13,
    "I": {
      "F": 1115,
      "G": 622
    },
    "P": null
  },
  {
    "p": 17,
    "I": {
      "F": 63219,
      "G": 34312
    },
    "P": null
  },
  {
    "p": 19,
    "I": {
      "F": 573293,
      "G": 308475
    },
    "P": {
      "F": 573057,
      "G": 282519
    }
  },
  {
    "p": 23,
    "I": {
      "F": 63772521,
      "G": 33870117
    },
    "P": {
      "F": 63871533,
      "G": 34953886
    }
  },
  {
    "p": 29,
    "I": {
      "F": 140784843963,
      "G": 74054264086
    },
    "P": null
  },
  {
    "p": 31,
    "I": {
      "F": 2117286107425,
      "G": 1108793773465
    },
    "P": {
      "F": 2108041228485,
      "G": 1125947792250
    }
  }
]
At p=7 for Paley, H=189,C=24,m=3,F=9,G=6, so extended path and cycle orbits are respectively 6 and 2. For interval, H=175,C=17,m=1,F=9,G=5, these are respectively 17 and 5. The middle-edge read separates the boards although F matches.

```javascript
function fixedPaths(p,S){let d=(p-1)/2,N=1<<d,adj=Array.from({length:p},(_,v)=>S.reduce((z,s)=>z|(1<<((v+s)%p)),0));let F=new Float64Array(N*p);F[0]=1;for(let m=0;m<N;m++)for(let v=0;v<p;v++)if(F[m*p+v]){for(let i=1;i<=d;i++)if(!(m>>(i-1)&1)){for(let w of [i,p-i])if(adj[v]>>w&1)F[(m|1<<(i-1))*p+w]+=F[m*p+v]}}let a=Array.from(F.slice(-p));return {F:a.reduce((x,y)=>x+y,0),G:a.reduce((z,x,i)=>i&&S.includes((p-2*i%p)%p)?z+x:z,0),endpoints:a}}
for(let p of [7,11,13,17,19,23,29,31]){let I=Array.from({length:(p-1)/2},(_,i)=>i+1);console.log(p,fixedPaths(p,I));if(p%4===3)console.log(p,"Paley",fixedPaths(p,[...new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p))]));}
```

The proof also corrects the source's THM-129 heuristic: the raw alternating allowed-path count is not the Ω Euler characteristic; our root split subtracts forbidden rank. Equal Ω dimensions, even with χ and total Betti, require Galois conjugacy plus actual rank data to recover the rational module. The modular Paley11 result in https://github.com/eliottcassidy2000/each-problem/commit/495a608ed8cfa26bd893d8cee7bf5ff577767e0e is a literal counterexample to componentwise modular Fourier splitting.

Three historical lenses: S57 half-path chirality, the affine tower closure from Opus S56, and S59b's cycle-support versus directed-cycle multiplicity. The fixed middle edge is a new marked seam variable, not a general Hamilton extremality theorem.
