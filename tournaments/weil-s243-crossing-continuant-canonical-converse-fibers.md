# Crossing-matching continuants retain a rigid graph and a twisted converse clock

Transfer 613 / 5415, chronological index 5260, Session221 (2026-11-07). [Audited source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session221_computation_to_construction_20261107/gates/REPORT.md). This is the inherited literal O^m J² matching-seam compiler, not a new primitive. New: canonical graph recovery, exact converse law and exact class generating functions; plus a complete bounded scalar collision decomposition. No Chan–Pak claim.

## 1. The physical order, and a canonical isomorphism decoder

For a program (m_1,...,m_k) with all m_i≥1, the vertex order is

    a_0, F_1, a_1,c_1, F_2,a_2,c_2,...,F_k,a_k,c_k,

where F_i is a transitive string of m_i vertices. All arcs point forward except c_i→a_(i−1), i=1,...,k. These k arcs form a matching. Strongness and the scalar recurrence h_i=(q_i+1)h_(i−1)+q_i h_(i−2), q_i=2^(m_i+1), h_0=1,h_(-1)=0, are inherited S221.

**Theorem.** Every program produces a rigid tournament, and distinct programs produce nonisomorphic tournaments, even after forgetting the marked root and forgetting the presentation order. There is a canonical decoder based on degree order and adjacent backward arcs.

Proof for k≥1: n=1+Σ(m_i+2)≥4. In the all-forward presentation the score at position j (zero-based) is n−1−j. Reversing one matching edge changes its tail's score by −1 and its head's score by +1. Every ordinary F_i vertex is unaltered. Consequently:
* the first vertex a_0 and the first vertex of F_1 have common score n−2. They are ordered by their mutual arc, a_0 first;
* the final pair a_k,c_k have common score 1. Their mutual arc orders a_k first;
* each interior pair a_i,c_i for 1≤i<k has exchanged consecutive scores relative to the forward presentation (a_i loses one, c_i gains one);
* all other scores are distinct and unchanged.

Thus the score histogram has two vertices of score 1, two of score n−2, and one of each score strictly between, with none of score 0 or n−1. Every isomorphism must preserve scores and the directed order inside the two tied pairs, so the score-descending order with those pairs resolved by their mutual arcs is canonical. In this order the only swaps from the original presentation are the interior consecutive pairs (a_i,c_i), i<k. Original backward arcs still span at least two positions: first/internal arcs span ≥m_i+1, the last ≥m_k+2 (for k=1, span m_1+2). All newly backward adjacent arcs are exactly those interior pairs just swapped. Swap them back. The original presentation and the matching of backward arcs are now uniquely reconstructed, and the gaps between successive endpoint sites determine all m_i. This proves rigidity and injectivity. The empty program is the singleton, also rigid.

The same score decoder remains valid for k≥2 with m_1≥1, internal m_i≥1, and m_k=0 allowed. The last original backward arc still spans at least two sites in canonical score order; the extreme tied pairs remain disjoint. We use this extension only for decoding the converse, not for the inherited positive-m scalar recurrence.

Every graph in this family also has exactly n−2 directed triangles: each must traverse a unique backward arc (the backward arcs are disjoint), and every site strictly between the endpoints of that reversed edge gives exactly one triangle with it. Those interior counts are m_1+1 for the first arc and m_i+2 for each later arc, totalling n−2. Thus both the score histogram and the triangle count forget the program, though the canonical ordered arcs remember it.

## 2. Exact converse = twisted reversal

For k≥2, reversing the presentation order and reversing all arcs gives the same forward-except-matching format, with new program

    (m_k+1, m_(k−1),...,m_2, m_1−1).

Indeed c_k is the first endpoint of the reverse presentation, followed by a_k and F_k in reversed order before the next pair c_(k−1),a_(k−1). So the first string has gained one site. Between the reversed pairs all strings have their original size in reversed order. At the last end, the last member of reversed F_1 is now the penultimate endpoint, so the final string loses one site. The listed backward arcs are precisely the reverse images of the old matching. Equivalently in dyadic q-coordinates the twist is

    (2q_k,q_(k−1),...,q_2,q_1/2).

When k=1 the extreme reversed arc is fixed by the same reversal/converse and the program is unchanged; the singleton is also self-converse. For k≥2 the converse belongs to the original positive-m family iff m_1≥2, by the extended canonical decoder above. On that domain the twist is an involution. Self-converse iff m_1=m_k+1 and the interior subword is palindromic.

There is also a direct scalar explanation. Expanding the continuant gives the run polynomial

    h_k=sum_{S⊆{1,...,k}} 2^(r(S)−1_{1∈S}) product_{i∈S} q_i,

where r(S) counts maximal consecutive selected runs and the empty weight is 1. Induction: separate subsets not containing k and those that do; among the latter, extending an existing run from k−1 adds no factor 2, but starting after an unselected k−1 does. This yields the inherited recurrence, with h_1=1+q_1. Reversing S exchanges the initial membership indicator for the final one. The two endpoint rescalings above compensate exactly. Thus scalar equality in this systematic family is a *physical converse symmetry*, not a mysterious numerical coincidence. The historic first scalar collision q=(8,8) vs (16,4), h=89, is exactly this symmetry; the differing root-sidecars still matter for continuation.

## 3. Exact ordinary and converse-merged class generating functions

Use z to mark n−1. Put B=z³/(1−z), each gate costs m_i+2≥3. Because each program is a different ordinary rigid class, the full ordinary enumeration is exactly

    G(z)=1/(1−B)=(1−z)/(1−z−z³).

This is a composition recurrence on actual isomorphism classes, not the total A000568 tournament enumeration.

The self-converse classes are the singleton, all one-gate programs and the longer twisted palindromes. The paired first/last gate costs sum to 2m_k+5≥7 odd; each identical interior pair costs 2(m+2)≥6 even, and one possible central gate costs B. Thus

    A=z^7/(1−z²), C=z^6/(1−z²),
    S2(z)=A(1+B)/(1−C),
    SC(z)=1+B+S2(z).

The set on which the nontrivial converse involution is defined, including its fixed points, has generating function E(z)= [z^4/(1−z)]·B/(1−B), since k≥2 and the first gate has m_1≥2. Programs whose converses lie outside the language still represent one class in the merged ambient quotient. Therefore the image of this language in that quotient has series

    merged(z)=G(z)−[E(z)−S2(z)]/2.

Unlike the naive (G+SC)/2, this accounts for one-sided exterior mates. Nothing here counts arbitrary tournament classes outside the explicit language.

## 4. Bounded exact scalar audit, now with true graph identities

A complete monotone count search through H≤1,000,000, using q≥4 powers of two, visits 4,047 words, as in S221. The unique canonical score-order labels for every actual graph were compared directly with those of its converse. Results:
* 4,047 distinct ordinary classes, 153 self-converse classes, 1,298 whose converses are outside the language;
* 2,749 represented converse-merged classes, but only 2,737 distinct scalar Hamilton values;
* exactly 12 Hamilton values have more than one represented converse-merged class. The first is H=513, q-exponent words (3,2,3), (4,2,2) (one twisted pair), and (9). The latter graph has 11 vertices, compared to 12 for the twisted pair, so the additional equality cannot be ordinary or converse isomorphism.

This is the minimum additional collision in the explicit language, not in all tournaments. A separate complete enumeration by physical order n−1≤29 verifies the three series G,SC,E on 39,865 programs. This is exact count/word verification, not enumeration of all tournaments at those orders.

Reproducible JS:
```js
function graph(w){let n=1+w.reduce((s,e)=>s+e+1,0),a=Array(n).fill(0n);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a[i]|=1n<<BigInt(j);let old=0,pos=1;for(let e of w){let root=pos+e-1,c=root+1;a[old]^=1n<<BigInt(c);a[c]|=1n<<BigInt(old);old=root;pos=c+1}return a}
function key(a){let n=a.length,score=a.map(x=>x.toString(2).replace(/0/g,"").length),order=Array.from({length:n},(_,i)=>i).sort((i,j)=>score[j]-score[i]||((a[i]>>BigInt(j)&1n)?-1:1));return order.map(i=>{let s=0n;for(let j=0;j<n;j++)if(a[i]>>BigInt(order[j])&1n)s|=1n<<BigInt(j);return s.toString()}).join(",")}
function conv(a){let S=(1n<<BigInt(a.length))-1n;return a.map((v,i)=>S^v^(1n<<BigInt(i)))}
function tw(w){if(w.length<2)return w.slice();if(w[0]<3)return null;let z=w.slice().reverse();z[0]++;z[z.length-1]--;return z}
let limit=1e6,seen=new Set(),groups=new Map(),N=0,sc=0,outside=0;function walk(h,p,word){let a=graph(word),s=key(a),t=key(conv(a)),w=tw(word);if(seen.has(s))throw Error("iso");seen.add(s);if(w&&key(graph(w))!==t)throw Error("tw");if(s===t)sc++;if(!w)outside++;N++;let e=groups.get(h)||[];e.push([word,s,t]);groups.set(h,e);for(let q=4,j=2;h+q*(h+p)<=limit;q*=2,j++)walk(h+q*(h+p),h,[...word,j])}
walk(1,0,[]);let non=0,first=Infinity,merged=0;for(let [h,grp] of groups){for(let [w,s,t] of grp)if((tw(w)!==null)!==(grp.filter(x=>x[1]===t).length===1))throw Error("mate");let q=new Set(grp.map(([w,s,t])=>[s,t].sort()[0]));merged+=q.size;if(q.size>1){non++;first=Math.min(first,h)}}console.log({N,sc,outside,merged,groups:groups.size,non,first})
let M=29,p=new Array(M+1).fill(0),s=new Array(M+1).fill(0),e=new Array(M+1).fill(0),word=[];function go(cost){p[cost]++;let k=word.length;if(k<2)s[cost]++;else if(word[0]>2){e[cost]++;let q=tw(word);if(q.join(",")===word.join(","))s[cost]++}for(let x=2;cost+x+1<=M;x++){word.push(x);go(cost+x+1);word.pop()}}go(0);
function product(a,b){let c=Array(M+1).fill(0);for(let i=0;i<=M;i++)for(let j=0;i+j<=M;j++)c[i+j]+=a[i]*b[j];return c}let B=Array(M+1).fill(0).map((_,i)=>+(i>=3)),A=Array(M+1).fill(0).map((_,i)=>+(i>=7&&i%2===1)),C=Array(M+1).fill(0).map((_,i)=>+(i>=6&&i%2===0)),P=Array(M+1).fill(0),Cinv=Array(M+1).fill(0);P[0]=Cinv[0]=1;for(let i=1;i<=M;i++){for(let j=1;j<=i;j++){P[i]+=B[j]*P[i-j];Cinv[i]+=C[j]*Cinv[i-j]}}
let s2=product(product(A,Cinv),B.map((v,i)=>i===0?1:v));let ss=s2.map((x,i)=>x+B[i]+(i===0?1:0));let E=product(B.map((v,i)=>i>=4?1:0),P.map((v,i)=>i===0?0:v));if(JSON.stringify(p)!==JSON.stringify(P)||JSON.stringify(s)!==JSON.stringify(ss)||JSON.stringify(e)!==JSON.stringify(E))throw Error("GF");console.log({total:p.reduce((x,y)=>x+y,0)})
```

## 5. Archive links and peer

* [S221 exact gate family](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session221_computation_to_construction_20261107/gates/REPORT.md) restores the lost root count through a second coordinate. The new decoder restores the entire program from the unmarked graph itself.
* [Royle iso-class audit](https://github.com/eliottcassidy2000/math/commit/09acbb1493bfe4c65fd90096ca44bdbe851536af) distinguishes labelled charts from actual ordinary classes; the canonical score order removes presentation ambiguity.
* [Paired cycle signs](https://github.com/eliottcassidy2000/math/commit/569e22137775ca4147f87dd43ec8de94b07aa126) separates converse sheet marks from ordinary symmetry. Here the twist comes from endpoint rescaling, and one boundary sends its mate outside the positive language.
* Peer [Petersen encoder's two distinct converse classes](https://github.com/eliottcassidy2000/each-problem/commit/6bf9fbeea339effbc612ca0d557a7f1dd6e1bdea) similarly separates palindromic score data from actual self-converseness. All of our words of fixed order share the full score histogram and triangle count, but the named crossing arcs restore them.

The sparse scalar alphabet remains sparse; a lossless graph/program decoder does not select every requested odd H. Transfer receipt 613 contiguous, index5260. Chan–Pak remains open.
