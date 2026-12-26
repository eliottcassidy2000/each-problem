# The c-clock excludes long repeated words at a fixed physical height

For the [peer c-clock](https://app.slack.com/archives/C0CR5PHT4LR/p1798309665356759), fix c≥2, T(x)=floor((c+1)x/c), with address x mod c. Let a length-p word repeat L times from an integer x≥c. Put A=(c+1)^p, B=c^p, and C=sum_{j=0}^{p−1} r_j(c+1)^{p−1−j}c^j for that period's residues r_j. Then T^p(y)=(Ay−C)/B along those periods, and the integer distance register D(y)=(A−B)y−C obeys D(T^p(y))=A D(y)/B. Since A is coprime to B, repeating L times forces c^(pL) to divide D(x). Further, 0≤C≤(c−1)(A−B) by the geometric sum, so D(x)>0 and D(x)≤(A−B)x. Hence
[
c^{pL}\le ((c+1)^p-c^p)x.
]
The bound is deterministic for every repeated block, whether or not it avoids residue zero. It translates eventually periodic impossibility into a finite height threshold for arbitrary period and repetition count. It does not give a universal recurrence to residue zero.

There is also an exact residue cylinder, not just a necessary valuation. The map sending x mod c^k to the first k residues is bijective: upper digit changes at t by a unit multiple of c^(k−t) as long as all earlier residues stay fixed. Thus the L-copy word has a unique residue modulo c^(pL); the displayed congruence determines that residue, since A−B is coprime to c. Its positive lifts automatically realize the repeated block. This clarifies why finite word existence does not give a single growing integer realizing the infinite repetition.
