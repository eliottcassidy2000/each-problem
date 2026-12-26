# Rank25: eighteen-surplus mixture (8,0,4), low-degree support banks

Conditional #151 12-site carrier with twelve disjoint three-edge forest menus: eight matchings and four trees. From the previous complete fourteen-surplus mixture (7,1,4) (each-problem 5d15839817a24be89a76941c29d720aefafc0d85) the pairing-average identity is
    e>=0, Σ e = 8*46+4*28−462=18,
    Ke=4 Σ_i a_i K(·,A_i), Σ_i a_i=8,
where folded six-cut kernel K has distinct entries 1,-1/6,1/15,-1/20. A dual price P=Σ w_i K(·,A_i), with P(A_i)>=1 and max P<16/9, yields a contradiction (32>18 max P). This is strictly stronger than the earlier threshold 2.

Let u be the distinct support count, graph of adjacent kernel −1/6, maximum degree Δ. All u<=6 are already excluded by the earlier dual certificates in the fourteen-surplus note: u<=5 uses W<=15, u=6 with Δ<=4 uses W<=360/17, and u=6 with a degree-five center is the exact 522-matrix finite bank with cheap bound 57/50 and exceptional six-star price 1. These are each below 16/9, independent of matching multiplicities. In particular no new calculation is needed for repeated-support configurations with at most six distinct cuts.

**New theorem: all support banks of at most eight distinct cuts and Δ<=3 are excluded.**
The Gram matrix is strictly diagonally dominant (absolute off-diagonal row sum ≤3/6+4/15<1). Minimize (1/2)w^T Cw−Σ w_i over nonnegative w as before. At each positive coordinate Cw=1, at all others Cw>=1. If v is the count of positive coordinates and W their total, summing those equations gives
    W <= v/[1−min(3,v−1)/6−(v−1-min(3,v−1))/20].
For v<=7 this is at most 20; at v=8 it is 80/3. Since all prices outside the positive support are ≤W/15, only the equality case W=80/3 requires an additional argument.

Equality forces the eight-vertex adjacency graph to be 3-regular with every nonneighbor at folded distance three. A distance-three nonneighbor of A cannot be adjacent to any distance-one neighbor of A: orient the latter as a one-swap, so the intersection with the former has size 2,3,4. The three neighbors of A must therefore account for their degree entirely within that four-set, making K4; the other four sites form another K4. Both cliques are fully separated by folded distance three.

Choose a physical orientation of the first clique so its four members are C∪{x_i}, |C|=5 and four distinct sites x_i. This is possible because a clique of one-swaps is a star or top (and complement exchanges them); all one-swaps of A differ by at most two physical swaps, so folded adjacency here is literal. Set X={x_i}, O the remaining three sites. Each member of the other clique has intersection 3 with every C∪{x_i}; hence it contains all or none of X. Complement if needed to choose none; it then is O plus a three-subset of C. Pairwise adjacency now means those three-subsets intersect in two, so a four-clique in J(5,3) must consist of the four triples of a common four-subset U⊂C (a star fixing two has at most three choices). Thus equality has a single physical form up to the allowed relabelings and complements.

All weights equal 10/3 because C is positive definite and its constant row sum is 3/10. To attain the upper price 16/9, an outside cut would have to have intersection 2 or 4 with ALL eight supports. For the first four sets this requires all or none of X, since mixed membership would give two consecutive intersection sizes rather than only even sizes. Complement so none of X; the cut must then contain four sites of C and two of O. Its intersection with the second four sets includes two sites of O plus either two or three of each triple of U. At least one of those triples is wholly in the chosen four sites of C, producing intersection five and contradicting the required positive kernel. Every actual outside price is therefore strictly below 16/9. This suffices to close the remaining low-degree equality case. For reference, an exact 462-cut replay of that unique physical form gives maximum price exactly 1:
```js
let pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
let C=31,O=(1<<9)|(1<<10)|(1<<11),U=15;
let A=[5,6,7,8].map(i=>C|(1<<i)),B=[0,1,2,3].map(i=>O|(U^(1<<i)));
let best=-Infinity;
for(let x=0;x<4096;x++)if(pop(x)==6&&x<(4095^x)){
 let v=[...A,...B].reduce((s,a)=>s+[60,-10,4,-3,4,-10,60][pop(x&a)],0);
 best=Math.max(best,v);
}if(best!==18)throw Error("price"); // true price = best/18 = 1
```
This excludes all u<=6 and all banks with Δ<=3 in the eighteen-surplus mixture. Remaining cases are u=7 or8 with degree>=4. It neither exhausts (8,0,4) nor proves unrestricted #151.
