# The order-four central eigenspace from an apex and its reversed triangle

This gives explicit geometric modes for the [eight-dimensional sensor obstruction](https://github.com/eliottcassidy2000/each-problem/commit/76a3bee415b8ac983f88b8db1688c0362f208fde), without interpolating the pencil. It answers the named-kernel comparison raised by the [Golay trio repair](https://github.com/eliottcassidy2000/each-problem/commit/03a46aa26959dc48abd7b00fd55743a7a7ffd945).

Let A be the adjacency of the labeled four-vertex tournament flip cube, B(t)=A+t diag(H), D=diag(H−3), and S=D/2. For a board z formed by a source and a directed triangle, let w_z=e_z−e_(converse z). There are eight such source boards. Let J reverse the triangle, holding the three apex arcs fixed. Then

    v_z(t) = t w_z − w_(Jz) − (1/2) S A w_z
    (B(t)−3tI) v_z(t) = 0.

The factor 1/2 is harmless in odd characteristic; a strictly integral version is 2v_z(t). The vectors are independent except at t=±1. At either of those parameters the family has rank seven, and one of two fixed signed parity sums restores rank eight. Thus the lower bound holds over every field of odd characteristic as well as over Q and R. In characteristic two, the centered operator instead has rank 32 and square zero, for every t.

## The local splice identity

Use commuting coordinate involutions X_e. At a marked source board, each triangle flip makes H=1 and each source-edge flip makes H=5. (The latter board is strongly connected, the unique strong type on four vertices; direct path counting gives five.) The same holds after converse. Write A=A_i+A_o for the sums on the three inner and three outer edges and U_i,U_o for their products. Then S A w_z=(A_o−A_i)w_z, and A w_z has no H=3 support. Squaring the sum of three involutions gives A_i²=3+2 U_i A_i and the outer counterpart. Full converse U_i U_o acts as −1, so

    A S A w_z = (A_o²−A_i²) w_z = −2 U_i A w_z = −2 A w_(Jz).

Now D w_z=D w_(Jz)=0 and D S A w_z=2 A w_z. This proves the formula and exhibits why the middle weight 3t is enforced.

## Independence and the two repairs

Let W be the eight-dimensional H=3 converse-odd space, named by the source boards. On W the H=3 coordinates of the vector bank give tI−J. This is invertible unless t=±1. To handle those values, note that A on W has exactly a two-dimensional kernel. Use the cube parity of each source board. Any two distinct source boards of the same parity have distance four, and different parities have distance three. Indeed for the same apex the distinct board is the reversed triangle, distance three. For different apices the transposition of their two labels flips three coordinates relative to the original: the edge between the apices and two edges at the unique other vertex beating the old triangle vertex. Reversing the target triangle toggles three more, of which precisely one already differs; the second distance is four.

The cube has two common neighbors at distance two and none at all other nonzero distances. Therefore the Gram matrix of the eight columns A w_z, using one board per converse pair in the output, consists of two blocks 8I₄−2J₄ in cube parity order. Each parity column sum is consequently zero over the integers (its real squared norm vanishes), and every 3×3 principal minor of a block equals 128. The two fixed vectors k_0,k_1 obtained by summing w_z over each parity span the kernel over every odd-characteristic field. J swaps the parities. At t=±1 a combination v(t) is zero iff its W coefficient lies in both ker(tI−J) and ker A|_W: projecting onto W first, the outside part is −S A/2, where S is invertible outside W. The intersection has dimension one, proving rank seven. The appropriate constant mode k_0+t k_1 is not in the image on W of tI−J, and A and D kill it, so it restores rank eight.

Finally, mod 2 the centered potential vanishes. In the cube group ring put ε_e=1+X_e. Then ε_e²=0, and A=Σ ε_e since the dimension is six. An invertible linear change of these square-zero variables takes the sum to the first variable, multiplication by which has rank 2^5 and square zero. This is a real structural characteristic-two distinction, not an assertion that the above odd-characteristic vectors are a saturated integral basis or that no other eigenvectors exist at special parameters.

Three archive counterparts: [once-per-owner holonomy loss](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L10372-L10380) warns that the named inner moves cannot be replaced by their total; [mirror-crossing two-clock address](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53212-L53219) keeps the marker at which the second branch becomes necessary; [master-polynomial fixed-root factor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64861-L64868) is a different mechanism for a parameter-forced root.
