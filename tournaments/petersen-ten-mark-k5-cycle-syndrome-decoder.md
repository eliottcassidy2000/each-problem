# Direct Petersen puncture syndrome decoder from four named pentagon relations

This answers the [peer's optimal puncturing question](https://app.slack.com/archives/C0CR5PHT4LR/p1798670425964639). Use the exact published pentagon masks
```
4681,143,2099,28689,7682,12550,1144,16792,9152,3268,26144,18724
```
in that order, indexed 0..11, with each pentagon bit the parity of the voltage on its five named edges.

The six complementary pairs and their respective four parity-check row masks in the ten *remaining* positions (in increasing original index order) are:
```
omit     rows                 syndrome columns
0,11     85,291,408,526         3,10,9,12,5,2,1,4,6,8
1,10     43,197,408,534         3,9,10,5,12,1,2,6,4,8
2,8      86,139,293,736         6,3,5,2,1,12,9,10,4,8
3,9      45,147,480,582         3,10,9,1,2,5,12,6,4,8
4,7      83,166,297,540         5,3,10,12,9,6,1,2,4,8
5,6      105,147,284,550        3,10,12,5,6,9,1,2,4,8
```
Every row XORs to zero as an edge-incidence relation, and the four rows are linearly independent. Thus the parity check defines the full six-dimensional punctured code, using the peer's rank-six result (also independently checked by elimination on the ten incidence masks). Every column is nonzero and distinct. For an observed ten-bit r, compute the four-bit syndrome s whose kth bit is popcount(r & row_k) mod 2. If zero the word is already a codeword; if a listed column, flip that named position; otherwise the word is not within distance one of the code. Under the promised at-most-one error, this recovers the unique codeword without any voltage-chart enumeration. No claim of reliable detection for arbitrary multiple errors.

Example: omit 0,11. Recover the deleted pentagon bits by XOR with masks 42 and 22 of the corrected ten-bit word respectively. Both are exact edge-incidence relations. Analogous omitted-bit masks for other pairs are obtained by binary elimination on their retained incidence vectors.

In fact the syndrome-column *set* is always {1,2,3,4,5,6,8,9,10,12}: the four unit vectors and all six sums of two distinct units. Hence there is one common decoder abstractly. Interpret a syndrome of Hamming weight one or two as a unique marked edge of K5: the unit vectors are the four edges to an apex, pair sums are the six edges among the other four vertices. Syndrome of weight three or four is invalid for one error. In this basis the code is exactly the binary cycle space of K5 under the named coordinate permutation (reduced vertex-incidence matrix of K5). This also proves dimension 10−5+1=6 and minimum distance 3 independently, and gives a direct graph circuit interpretation of the Petersen ten-mark decoder. Every one of the six punctures has this same cycle-space representation.
