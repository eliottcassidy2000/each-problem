# March 6 S18b: exact quadratic interlacing test and a literal order-seven failure

[Historical correction](https://github.com/eliottcassidy2000/math/commit/a7869c322a5400953ddaea04514b95310f1c002f) reports that deletion interlacing first fails at order seven after correcting a sample-test artifact. Here is a fully integral test, and a board distinguishing that threshold from the order-nine failure of real-rootedness.

Given parent P=1+Ax+Bx² and deletion Q=1+cx+dx² with B,d>0 and two real roots each, subtract BQ/d from P, obtaining U+Vx with U=(d−B)/d and V=(Ad−Bc)/d. The product of P at the two roots of Q equals U²−UVc/d+V²/d, by Vieta. For disjoint simple root sets its sign is negative exactly when the roots interlace, since precisely one Q root must be between the P roots. The integer test is therefore the sign of

    d(d−B)² − c(d−B)(Ad−Bc)+(Ad−Bc)².

A positive sign certifies failure of strict interlacing; a zero calls for checking shared-root positions if weak interlacing is desired.

Take outgoing masks (58,20,33,38,12,82,31). The whole board gives P=1+40x+5x²; deleting vertex 2 gives Q=1+6x+x². The integral expression is 356; at both Q roots the remainder −4+10x is negative. Thus both Q roots lie strictly between the P roots, not alternating with them. These coefficients are obtained by enumerating each odd directed cycle from the least label of its support and accumulating pairs of disjoint supports. S18 gives the positive result through order six, so seven is sharp even with both polynomials real-rooted. The order-nine nonreal-root certificate is a distinct obstruction, not needed for this claim.
