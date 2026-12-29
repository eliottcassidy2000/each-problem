# Transfer 1601 — fourth Hamilton height at fixed packing rank

Source: [Oracle May 30 S6, HSpectrumExtended](https://github.com/eliottcassidy2000/math/commit/0e9ac8172cc778305599660559992acc528a86a7), actual chronological index 1337/raw 1338. The session asked for sharper H-spectrum constraints. Rather than assume a higher-order Paley maximum, extend [Transfer 1600](https://github.com/eliottcassidy2000/each-problem/commit/e688ba6e3286670c5d6714bbf508021278e40716) to the next attained fixed-rank value.

## Theorem

For every maximum odd-cycle packing rank k≥2 the four smallest distinct possible values are

3^k, 5·3^{k−1}, 17·3^{k−2}, **23·3^{k−2}**.

The fourth equality class consists precisely of ordinal joins of k−2 directed triangles, singleton spectators, and one six-vertex strong board obtained by orienting all nine cross-arcs between two directed triangles one way except **two minority arcs with a common endpoint**. Equivalently the 512 cross-contact charts contain exactly 36 such H=23 masks. This is a fixed-rank constraint and equality classification, not an unrestricted forbidden-height result.

## Proof

Use OCF (odd-cycle pack formula) and choose k disjoint directed triangles Q. Their subpacks give H≥3^k. Every additional individual odd cycle meeting r selected triangles contributes 2·3^{k−r} from extensions using only selected triangles disjoint from that cycle. Distinct additional cycles give disjoint families.

The following finite lemmas are independently reproducible by Hamilton subset DP and direct cycle enumeration:
1. Two disjoint directed triangles, all 512 cross contacts: H=9 for constant contact; H=17 iff one minority arc; H=23 iff two minority arcs share an endpoint; any nonconstant board has at least four extra odd cycles confined to those six vertices. Other possible H values ≥27.
2. The six-board H=17 with a singleton attached nonuniformly (62 nonconstant attachments) has H≥27.
3. Two forward-ordered cyclic triples with singleton x making a triangle with one site of each triple: minimum H=31 among the 49 legal attachments.
4. H=17 six-board with a third directed triangle having opposite uniform directions to the two constituent triples (two charts), H=135 or 2931. If both directions agree the board is an ordinal join and H=51.

### Case A: some nonconstant selected pair

If at least two distinct unordered pairs of selected triangles have nonconstant contact, each supplies at least four extra odd cycles meeting just its pair of selected triangles, confined to six vertices. Even if the two pairs overlap in one selected triangle, these cycles are distinct (each touches both of its named triangles). Hence H≥3^k+16·3^{k−2}=25·3^{k−2}.

For H≤23·3^{k−2}, exactly one nonconstant pair remains. Its induced strong six-board B has H≥17. The product lower bound H(B)·3^{k−2} implies H(B)=17 or 23. If it is 23, equality forces absence of any other odd cycle not internal to B or another selected triangle: even its singleton packing would increase H. All other vertices have uniform contact to each strong block, since a mixed outside contact to a strongly connected set yields an additional directed triangle crossing the boundary. Contract the blocks. A directed quotient triangle would lift to an extra odd cycle, so the quotient is transitive. This establishes the equality structure at 23.

If H(B)=17, all other selected pair contacts are constant. Every other selected triangle must have the same direction toward both halves of B, since opposite directions give the 9-site boards of lemma 4, yielding H≥135·3^{k−3}>23·3^{k−2}. Each unselected singleton must have uniform contact toward B, or lemma 2 gives H≥27·3^{k−2}. Likewise it must have uniform contact toward every other selected triangle: otherwise that triangle and singleton form a strong four-vertex board of H=5 disjoint from B and the remaining k−3 triangles, yielding H≥85·3^{k−3}>23·3^{k−2}. These inequalities are invoked only when the indicated additional selected triangle exists.

Therefore all strong blocks B and the remaining selected triangles are homogeneous modules. Contract and suppose the quotient contains a directed triangle of blocks. Write s_i,H_i for size and internal Hamilton count of a block (6,17), (3,3), or (1,1). The s_i s_j s_l distinct transversal triangles lift from the three blocks and may be packed with any internal cycle packings in the other blocks. They contribute at least

2 s_i s_j s_l · (17·3^{k−2})/(H_i H_j H_l),

in addition to the internal-only product. Since the ratios s_i/H_i equal 1 except for B, whose ratio is 6/17, this extra is at least 12·3^{k−2}. Thus a cyclic quotient gives H≥29·3^{k−2}, impossible. The quotient is transitive and H=17·3^{k−2}. This exhausts Case A.

### Case B: all selected pair contacts constant

A directed triangle touching none of Q violates rank. A triangle touching three selected blocks gives all 27 transversal triangles, forcing H≥27·3^{k−2} just as in Transfer 1600. A triangle touching exactly two selected blocks must use one old vertex from each and an unselected singleton; lemma 3 gives H≥31·3^{k−2}. Therefore every extra directed triangle touches exactly one selected block.

Let t count these extra triangles. If t≥3, their independent extension contributions give H≥27·3^{k−2}. If t=0 or1, the previous module classification gives respectively H=3^k or5·3^{k−1}.

If t=2 and both extra triangles touch the same selected C, let U be the union of C and the two extras. No other selected triangle meets U. If either extra triangle shares exactly one site with C, their union alone is a strong five-site tournament (the two cycles intersect) and so contains a directed pentagon by the classical strong-tournament Hamilton-cycle theorem. If both share two sites with C, they must have distinct extra vertices: otherwise a four-vertex tournament would contain three directed triangles, impossible (the four-vertex cyclic triangle count is at most two, since the number of transitive triples is Σ_v binom(outdegree(v),2)≥2). Again the induced union of size five is strongly connected and has a pentagon. In either case, U contains the three named triangles and a distinct odd cycle, so H(U)≥1+2·4=9 by OCF. Hence H(T)≥9·3^{k−1}=27·3^{k−2}.

If t=2 and the extra triangles touch different selected blocks, each shares two vertices with its selected triangle. Indeed an extra triangle sharing only one selected vertex either creates another triangle using two selected vertices via mixed outside contact, or, if both outside contacts uniform, creates two further triangles by changing its selected vertex. Since by hypothesis there is exactly one extra on each selected block, neither is possible. If the two extras use the same outside singleton, that singleton has mixed contact to both selected triples; since those triples have constant mutual contact there is a directed triangle using it and one vertex from each, contradicting the absence of touch-two triangles. If they use distinct outside singletons, the two disjoint induced strong-four blocks have H=5 each, giving H≥25·3^{k−2}. Thus in Case B the only values ≤23·3^{k−2} are the first two. This completes the proof.

## Exact finite replay

Independent reviewer passed every all-order case and independently reproduced the 512 cross boards, the 62 mixed-apex charts, 49 touch-two charts and 4 third-block charts.

The earlier direct DP for H on six vertices is reused, and the following standalone code reproduces every additional lemma. No numerical root calculation or search heuristic occurs.

```js
function ham(A){let n=A.length,M=1<<n,P=new Int32Array(M*n);
 for(let i=0;i<n;i++)P[(1<<i)*n+i]=1;
 for(let s=1;s<M;s++)for(let i=0;i<n;i++)if(P[s*n+i])for(let j=0;j<n;j++)
  if(!(s>>j&1)&&A[i][j])P[(s|1<<j)*n+j]+=P[s*n+i];
 return P.slice((M-1)*n).reduce((a,b)=>a+b,0);}
function board(mask,n=6){let A=Array.from({length:n},()=>Array(n).fill(0));
 for(let k=0;k+2<n;k+=3)for(let i=0;i<3;i++)A[k+i][k+(i+1)%3]=1;
 let b=0;for(let i=0;i<3;i++)for(let j=3;j<6;j++){A[i][j]=mask>>b++&1;A[j][i]=1-A[i][j]}return A;}
function crossCycles(A){let c=0;for(let i=0;i<6;i++){function dfs(path,S){
 let j=path.at(-1);if(path.length>=3&&path.length%2===1&&A[j][i]&&(S&7)&&(S&56))c++;
 for(let t=i+1;t<6;t++)if(!(S>>t&1)&&A[j][t])dfs([...path,t],S|1<<t);
 }dfs([i],1<<i);}return c;}
let m23=0;for(let m=0;m<512;m++){let A=board(m),h=ham(A),w=m.toString(2).replace(/0/g,"").length;
 let minority=w>4?m^511:m,E=[];for(let i=0;i<9;i++)if(minority>>i&1)E.push([Math.floor(i/3),i%3]);
 let rowcol=E.length===2&&(E[0][0]===E[1][0]||E[0][1]===E[1][1]);
 if((h===23)!==rowcol||((h===17)!==(w===1||w===8))||((h===9)!==(w===0||w===9))||(![9,17,23].includes(h)&&h<27)||(w>0&&w<9&&crossCycles(A)<4))throw Error("cross");
 if(h===23)m23++;
}
if(m23!==36)throw Error("count");
function apex(A,x){let n=A.length;return [...A.map((row,i)=>[...row,1-(x>>i&1)]),[...Array.from({length:n},(_,i)=>x>>i&1),0]];}
let U=board(510),V=board(511);
for(let x=1;x<63;x++)if(ham(apex(U,x))<27)throw Error("mixed strong6");
for(let x=0;x<64;x++)if((x&7)!==0&&(x>>3)!==7&&ham(apex(V,x))<31)throw Error("touch two");
let vals=[];for(let x=0;x<4;x++){let A=board(510,9);
 for(let i=0;i<6;i++)for(let j=6;j<9;j++){A[i][j]=x>>(i>=3?1:0)&1;A[j][i]=1-A[i][j]}
 vals.push(ham(A));}
if(vals.join(",")!=="51,135,2931,51")throw Error("third chart");
```

For clarity, the H=23 36 chart types break into 9 same-row and 9 same-column minority patterns at each weight 2 and 7. The 510 nonconstant contacts have extra cross odd-cycle counts at least 4 (18 achieve 4). The 49 rooted touch-two masks have H histogram 31:9,41:18,45:6,61:9,75:6,99:1; the mixed H17 apex minimum 27 occurs once for a chosen labeled founder.

## Source guardrails and connections

- [Oracle S6 spectrum](https://github.com/eliottcassidy2000/math/commit/0e9ac8172cc778305599660559992acc528a86a7) is only an axiom-dependent order-seven statement. The archived converse parity issue is already corrected in [signed Burnside](https://github.com/eliottcassidy2000/each-problem/commit/5abe061e8ce327b52588e4119a39243f6b8d4d1c). Every non-self-converse class has a distinct partner, so their number is even by definition of the involution.
- [Rooted triangle deficit](https://github.com/eliottcassidy2000/each-problem/commit/6851293d7088f488809a931a64573bb7f04fdc98) inspires pricing a defect in a fixed marked local chart rather than global order.
- [Archive's complementary six-site triangles](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), [support-overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), and [variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b) explain why physical local contacts determine the first gaps, and why quotient cycles cannot be treated as free spectators.

Open: the fifth height; case analysis at 25 now permits two nonconstant pairs, so a new three-block interference ledger may be necessary. No unrestricted Chan–Pak proof.
