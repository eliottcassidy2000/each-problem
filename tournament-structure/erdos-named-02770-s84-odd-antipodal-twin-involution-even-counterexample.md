# S84: the grid-symmetric twin theorem is exactly an odd-order mechanism

Source: [mac-mini S84, July 1](https://github.com/eliottcassidy2000/math/blob/73865e68965f7ef3a39e2aa61f4297b4f925627f/00-navigation/SESSION-LOG.md). Its conjecture was that the multiplicities of the grid-symmetric tiling counts are even (observed at orders five and six). The odd-order theorem below is uniform. At even order eight the conjecture is false.

## Definitions and proof

For a self-converse tournament T let A be its automorphism group and h a converse involution, so h reverses all arcs. A has odd order: any involutory automorphism interchanges two vertices, contrary to the direction of the edge joining them. The group of automorphisms and anti-automorphisms has order 2|A|, so its Sylow 2-subgroups have order two and are conjugate by A. Thus every choice of h gives the same marked isomorphism class. An involution reversing a tournament has at most one fixed vertex.

A Hamilton chart labels the vertices in path order, and the mirror sigma is reversal of the label order followed by reversal of every arc. Its fixed charts correspond precisely to Hamilton paths P satisfying h(P)=reverse(P), counted modulo C_A(h). Indeed a fixed chart gives a converse involution, and choices are conjugate. The action of the centralizer on full named paths is free. Consequently grid-symmetric count g(T) = |{P : h(P)=reverse(P)}|/|C_A(h)|.

For odd n >= 3 define T* by reversing exactly the m=(n-1)/2 antipodal edges {v,h(v)}; every other edge is unchanged. The resulting tournament retains h as a converse involution. This operation commutes with every relabeling of marked tournaments, is involutory, and therefore descends to unmarked self-converse isomorphism classes. It preserves C_A(h) literally. Every h-symmetric Hamilton path has the single fixed vertex of h at its midpoint; no antipodal edge occurs in it, since the endpoints of each antipodal pair occupy positions symmetric about that midpoint and are at distance at least two. Therefore the sets of symmetric named paths in T and T* are identical. In particular g(T*)=g(T).

The involution has no fixed isomorphism class. Suppose T and T* are isomorphic. By conjugacy of converse involutions we can choose an isomorphism s commuting with h. Then s intertwines the toggle, so s² is an automorphism of T commuting with h. Since A has odd order, s either has odd order (impossible because its odd iterate would toggle rather than fix T) or twice an odd order. Raising s to that odd order yields an involution u commuting with h and mapping T to T*. Every transposed vertex pair of u must be antipodal: on any un-toggled edge joining a transposed pair, u would reverse its orientation in T* while the edge has not changed. The central vertex c is fixed by u. But if u swaps v and h(v), the untouched edges to c have opposite orientations by the converse property, so u cannot induce the isomorphism. Hence u would be the identity, contradiction.

Thus each fiber of g(T) on self-converse classes of odd order >=3 has an explicit fixed-point-free involution. This is stronger than evenness of A051337. No uniform claim on even orders is implied.

The archived basic parity reduction follows independently from Rédei's odd Hamilton-path theorem and odd |A|: each (unmerged) tournament class has odd many charts H(T)/|A|. A nonself-converse merged class contains two such odd buckets, hence even; a self-converse one has odd count, as does its fixed-point count under sigma. The complement of free chart bits composed with sigma is fixed-point-free as soon as there exists an unforced mirror-fixed bit, e.g. edge {0,n-1} for n>=3.

## Finite independent checks and even-order boundary

Enumerate only reflection-fixed Hamilton charts, not all tournaments. Their number is 2^floor((n-1)^2/4). Relabel by the centralizer of the label reversal, of size 2^floor(n/2) floor(n/2)!, to obtain canonical keys. This is exact because all converse involutions are conjugate; two reflection-fixed charts in one tournament class are equivalent under this centralizer. Count chart keys, then histogram their multiplicities.

```json
[
  {
    "n": 3,
    "free": 1,
    "classes": 2,
    "hist": {
      "1": 2
    },
    "odd": []
  },
  {
    "n": 4,
    "free": 2,
    "classes": 2,
    "hist": {
      "1": 1,
      "3": 1
    },
    "odd": [
      [
        "1",
        1
      ],
      [
        "3",
        1
      ]
    ]
  },
  {
    "n": 5,
    "free": 4,
    "classes": 8,
    "hist": {
      "1": 4,
      "3": 4
    },
    "odd": []
  },
  {
    "n": 6,
    "free": 6,
    "classes": 12,
    "hist": {
      "1": 2,
      "3": 2,
      "5": 2,
      "7": 4,
      "9": 2
    },
    "odd": []
  },
  {
    "n": 7,
    "free": 9,
    "classes": 88,
    "hist": {
      "1": 10,
      "3": 12,
      "5": 16,
      "7": 32,
      "9": 18
    },
    "odd": []
  },
  {
    "n": 8,
    "free": 12,
    "classes": 176,
    "hist": {
      "1": 3,
      "3": 2,
      "5": 4,
      "7": 6,
      "9": 6,
      "11": 4,
      "13": 6,
      "15": 8,
      "17": 7,
      "19": 15,
      "21": 7,
      "23": 15,
      "25": 15,
      "27": 11,
      "29": 17,
      "31": 17,
      "33": 17,
      "35": 8,
      "37": 6,
      "39": 2
    },
    "odd": [
      [
        "1",
        3
      ],
      [
        "17",
        7
      ],
      [
        "19",
        15
      ],
      [
        "21",
        7
      ],
      [
        "23",
        15
      ],
      [
        "25",
        15
      ],
      [
        "27",
        11
      ],
      [
        "29",
        17
      ],
      [
        "31",
        17
      ],
      [
        "33",
        17
      ]
    ]
  },
  {
    "n": 9,
    "free": 16,
    "classes": 2752,
    "hist": {
      "1": 24,
      "3": 28,
      "5": 52,
      "7": 72,
      "9": 100,
      "11": 52,
      "13": 84,
      "15": 132,
      "17": 112,
      "19": 240,
      "21": 120,
      "23": 240,
      "25": 240,
      "27": 176,
      "29": 272,
      "31": 272,
      "33": 276,
      "35": 128,
      "37": 96,
      "39": 36
    },
    "odd": []
  }
]
```

In particular at order 8, exactly three self-converse classes have g=1, and ten bins have odd multiplicity. At order 9 the 65,536 charts produce 2,752 classes, every bin even, as required by the theorem. All 70,230 charts at orders 3–9 were processed. No extrapolation from enumeration is used for odd order. At even order a symmetric path passes directly through an antipodal middle edge, so the toggle does not preserve the named path bank. The odd fixed central vertex is exactly the obstruction to a self-isomorphism.

Replay (Node.js; number encoding is exact for n<=9; use BigInt for larger orders):
```js
function census(n){
 const e=[],ix=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=e.length;e.push([i,j]);}
 const seen=new Set(),orbits=[];for(let k=0;k<e.length;k++){if(seen.has(k))continue;let [i,j]=e[k],l=ix[n-1-j][n-1-i];seen.add(k);seen.add(l);if(j>i+1)orbits.push([...new Set([k,l])]);}
 const m=n>>1,perm=[];function pgen(a,left){if(!left.length){for(let mask=0;mask<(1<<m);mask++){let p=Array(n);for(let i=0;i<m;i++){p[i]=mask>>i&1?n-1-a[i]:a[i];p[n-1-i]=n-1-p[i];}if(n%2)p[m]=m;perm.push(p)}return}for(let x of left)pgen([...a,x],left.filter(y=>x!==y))}pgen([],Array.from({length:m},(_,i)=>i));
 // For each relabeling and each chunk of 8 free mirror bits, precompute its disjoint output contribution. 
 const k=orbits.length,blocks=Math.ceil(k/8),pow=e.map((_,i)=>2**i);
 const tables=perm.map(p=>{let base=0,w=Array(k).fill(0),owner=new Map();for(let i=0;i<k;i++)for(let j of orbits[i])owner.set(j,i);for(let j=0;j<e.length;j++){let [u,v]=e[j].map(i=>p[i]),id=ix[Math.min(u,v)][Math.max(u,v)],sgn=u>v?-1:1;if(sgn<0)base+=pow[j];if(owner.has(id))w[owner.get(id)]+=sgn*pow[j]}let t=[];for(let b=0;b<blocks;b++){let a=new Float64Array(256);for(let v=1;v<256;v++){let bit=v&-v;a[v]=a[v-bit]+(w[8*b+Math.log2(bit)]||0);}t.push(a);}return{base,t}});
 const counts=new Map;for(let a=0;a<2**k;a++){let key=Infinity;let b0=a&255,b1=(a>>8)&255,b2=(a>>16)&255;for(let {base,t} of tables){let c=base+t[0][b0]+(blocks>1?t[1][b1]:0)+(blocks>2?t[2][b2]:0);if(c<key)key=c;}counts.set(key,(counts.get(key)||0)+1);}
 const hist={};for(let v of counts.values())hist[v]=(hist[v]||0)+1;return{n,free:k,classes:counts.size,hist,odd:Object.entries(hist).filter(([k,v])=>v%2)};
}

console.log(JSON.stringify([3,4,5,6,7,8,9].map(census),null,2));
```

Related [half-path DP](https://github.com/eliottcassidy2000/each-problem/commit/7a6931a0ced84ea621414b05d34f94b6110a180d), [Parmenides's pure-blue SCC factorization](https://github.com/eliottcassidy2000/each-problem/commit/d906092dd984d237ca3b1701db18f37be423c33b). Next: even-order middle-edge-flip effect is a marked path-count complement on each antipodal pair, not the odd invariant.
