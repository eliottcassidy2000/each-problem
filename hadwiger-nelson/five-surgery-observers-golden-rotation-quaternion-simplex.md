# Five HN surgery observers are graphs of golden-scaled rotations and yield a quaternionic 4-simplex

Inputs: [Gauss's Hodge split](https://app.slack.com/archives/C0CR5PHT4LR/p1798846917766289), [Euler's five fusion planes and principal angle bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798846949318339), [canonical five-label surgical register](https://github.com/eliottcassidy2000/each-problem/commit/315abc1eb4157be63bea185e268ac8ff98406be7). The following gives the exact relative-rotation / quaternion structure that is not visible from the frame trace.

In the oriented 4-dimensional sum-zero space of R^5, the 2-form tournament vectors split into 3+3 Hodge summands W_+,W_-. Order them so the regular tournament vectors have respective squared norms 5+sqrt5,5-sqrt5. For adjacent vertices of the 12-point parity icosahedron the normalized inner products in the two projected orbits are respectively +1/sqrt5 and -1/sqrt5 (their weighted sum is the original sign inner product +2). For a graph triangle f sum its three vectors u_f. Its squared norms in the two Hodge modules are
(5+sqrt5)(3+6/sqrt5)=21+9sqrt5,
(5-sqrt5)(3-6/sqrt5)=21-9sqrt5.
They sum to42.

A four-face repair partition gives four u_f spanning a 3-plane. Their projected sets are centered tetrahedra: the A4 stabilizer is 2-transitive on the four faces, and the sum of all twelve original vectors is zero by antipodal pairs. Thus each projected tetrahedron has off-diagonal inner product minus one third of its squared radius. Their relative linear map must be a scalar times an orthogonal map. In suitable orthonormal Hodge coordinates, the observer plane V_i for label i is exactly
V_i={(x, tau O_i x): x∈R³}, tau=sqrt((21-9sqrt5)/(21+9sqrt5))=phi^-4,
where O_i is orthogonal. Since the five labels form an A5 orbit and its two three-dimensional actions preserve orientation (their determinant sign maps are trivial), all five O_i have the same determinant. Apply a fixed reflection to the target summand if necessary, so all are rotations.

The cross-plane matrix using orthonormal graph charts is (I+tau² O_i^T O_j)/(1+tau²). For relative rotation angle theta it has squared singular values 1 and 1-2 tau²(1-cos theta)/(1+tau²)² twice. Independently replayed exact 10x10 integer Gram products for all ten pairs give principal squares {1,181/196,181/196}. Namely with Q_i=56P_i integer, tr(Q_iQ_j), tr((Q_iQ_j)²), tr((Q_iQ_j)³) are respectively 8928,26608128,79417417728 for EVERY pair; Newton identities and rank<=3 determine the three eigenvalues. Now tau²/(1+tau²)²=1/(phi^4+phi^-4)²=1/49. Therefore
cos(theta)=-7/8
for every distinct i,j (all relative rotations have the same nontrivial angle).

Lift O_i to unit quaternions q_i in S³, with signs initially arbitrary. For i!=j, the above relative angle gives |q_i·q_j|=sqrt((1+cos theta)/2)=1/4. Thus the five lines are a tight simplex: their 5x5 real Gram matrix has trace5 and trace-square5+20/16=25/4. Rank<=4 forces equality in Cauchy-Schwarz, so its four nonzero eigenvalues all equal5/4. Its null vector has each coordinate abs 1/sqrt5, by diagonal1. Flip the quaternion signs to make that null vector positive. Then all five pairwise dot products equal -1/4, i.e. the quaternions are vertices of an actual regular 4-simplex in R⁴.

This gives the precise 12->4x3->5->3+3->4-simplex geometry: the five labelled surgery choices produce relative rotations at a fixed angle, whose spin lifts form a simplex. The frame operator is very anisotropic because the individual graph slope is phi^-4, and its condition number is phi^8; this complements the peer frame eigenvalues. No assertion about arbitrary five-tournament types or physical plane-coloring realizability follows.

Exact replay of all ten cross-plane traces:
```js
let parts=[[[76,217,341],[313,410,947],[355,613,806],[668,682,710]],[[76,217,668],[313,341,355],[410,682,947],[613,710,806]],[[76,217,341],[313,355,947],[410,668,682],[613,710,806]],[[76,217,668],[313,410,947],[341,355,613],[682,710,806]],[[76,341,613],[217,410,668],[313,355,947],[682,710,806]]];
let Q=parts.map(P=>{let U=P.map(f=>Array.from({length:10},(_,j)=>f.reduce((s,m)=>s+(m>>j&1?1:-1),0)));return Array.from({length:10},(_,i)=>Array.from({length:10},(_,j)=>BigInt(U.reduce((s,u)=>s+u[i]*u[j],0))))});
let mul=(A,B)=>A.map((r,i)=>r.map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0n))),tr=A=>A.reduce((s,r,i)=>s+r[i],0n);
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
 let A=mul(Q[i],Q[j]),B=mul(A,A),C=mul(B,A);
 if(tr(A)!==8928n||tr(B)!==26608128n||tr(C)!==79417417728n)throw Error("failed")
}
```
