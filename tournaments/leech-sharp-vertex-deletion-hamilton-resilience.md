# Sharp vertex-deletion resilience of Leech contact spines

The graph on the 196560 normalized minimal Leech vectors with unit-distance edges stays Hamilton-connected after any 4597 vertex deletions and Hamiltonian after any 4598. Both thresholds are sharp. Unlike the weaker whole-graph connectivity bound, the proof removes at most one low-degree vertex before finding a spanning route.

## Inputs and a robust core

The [Leech scheme P-matrix](https://arxiv.org/pdf/1401.1745#page=25) gives degree 4600, second eigenvalue 2300 and least eigenvalue -20 for this relation. Squaring its degree-4600 column gives 4600 I + 891 A_1 + 275 A_2 + 44 A_3 + A_5, so any pair has at most 891 common neighbors. See the prior coefficient and cut audit [here](https://github.com/eliottcassidy2000/each-problem/commit/9da9f698ad071a8fe37b7d6c3d475d2d9ad97dc1). The centered independent-set bound gives alpha<=850.

Delete any D of size <=4598. At most one surviving vertex can have degree <1800: two would each lose >=2801 neighbors and their lost neighborhoods have union >=5602-891=4711. Set aside the exceptional vertex v if there is one and call the remainder H. It has minimum degree >=1799.

For every X subset H with |X|<=200, H-X is 1100-vertex-connected. Otherwise a cut of <=1099 there gives a total deleted set T in the original graph with |T|<=4598+1+200+1099=5898. Take the smallest component U of the remainder, size a. Its minimum degree is >=1799-200-1099=500, so a>=501. The original eigenvalue bound gives
e(U,T) >= 2300 a (1-a/196560), and e(U,T)<=4600*5898.
First a<=23592 using a<=196560/2, then substitution gives a<13500. Take any 32 vertices from U. Their neighborhoods are all in U union T. If m(w) counts incidences to the 32 sites, sum m=32*4600 and sum m^2<=32*4600+32*31*891. Cauchy-Schwarz gives neighborhood union at least 32*4600^2/(4600+31*891)>21000, but a+|T|<19398. This contradiction proves the robust core. Since its independence number is <=850, every H-X is Hamilton-connected by [Chvatal–Erdos](https://www.renyi.hu/~p_erdos/1972-02.pdf).

## Put back the exceptional vertex

For a cycle, v has at least two distinct neighbors x,y after at most 4598 deletions. A spanning x-y path in H followed by y-v-x is a cycle. If there is no v, H is already Hamilton-connected and has an edge, so is Hamiltonian.

For a prescribed-endpoint path after at most 4597 deletions, v has at least three neighbors. If v is one endpoint, start at v and take any neighbor other than the other endpoint as the start of a spanning core path. Otherwise call the endpoints s,t. If s is a neighbor, set x=s and choose y among v's neighbors other than x,t. If s is not a neighbor, choose distinct x,y among v's neighbors other than t. Take a shortest s-x path P in H-{y,t} (the trivial path is allowed). The graph H-{y,t} is at least 1098-connected, so its internal distance layers on a shortest path have size at least 1098, giving |V(P)|<=180. Now H-V(P) admits a spanning y-t path by the robust-core lemma. Concatenate P, x-v-y and that spanning path.

Sharpness: delete 4599 neighbors of any vertex to give it degree one and block a spanning cycle. Delete 4598 neighbors to give it degree two, and prescribe its two remaining neighbors as the path endpoints. Any spanning path would then have to be exactly the two-edge path through that vertex, which is impossible on the remaining shell. These are reordering guarantees, not subsequence survival.
