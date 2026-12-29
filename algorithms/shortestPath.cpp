#include <iostream>
using namespace std;

// 0 means there is no direct road; positive values are road lengths in meters.
extern "C" int findShortestPath(int roads[], int nodeCount, int start, int destination,
                                int path[], int maxPath)
{
    cout << "Dijkstra is running" << endl;

    if (roads == nullptr || path == nullptr || nodeCount <= 0 ||
        start < 0 || destination < 0 || start >= nodeCount ||
        destination >= nodeCount || maxPath <= 0)
        return 0;

    const int INF = 1000000000;
    int distance[32];
    int previous[32];
    bool visited[32];

    if (nodeCount > 32)
        return 0;

    for (int i = 0; i < nodeCount; i++)
    {
        distance[i] = INF;
        previous[i] = -1;
        visited[i] = false;
    }
    distance[start] = 0;

    for (int step = 0; step < nodeCount; step++)
    {
        int current = -1;
        for (int i = 0; i < nodeCount; i++)
        {
            if (!visited[i] &&
                (current == -1 || distance[i] < distance[current]))
                current = i;
        }

        if (current == -1 || distance[current] == INF)
            break;

        visited[current] = true;
        if (current == destination)
            break;

        for (int next = 0; next < nodeCount; next++)
        {
            int roadLength = roads[current * nodeCount + next];
            if (roadLength > 0 && !visited[next] &&
                distance[current] + roadLength < distance[next])
            {
                distance[next] = distance[current] + roadLength;
                previous[next] = current;
            }
        }
    }

    if (distance[destination] == INF)
        return 0;

    int reversedPath[32];
    int length = 0;
    int current = destination;
    while (current != -1 && length < nodeCount)
    {
        reversedPath[length++] = current;
        if (current == start)
            break;
        current = previous[current];
    }

    if (reversedPath[length - 1] != start || length > maxPath)
        return 0;

    for (int i = 0; i < length; i++)
        path[i] = reversedPath[length - i - 1];

    cout << "Shortest distance: " << distance[destination] << " meters" << endl;
    return length;
}

#ifndef __EMSCRIPTEN__
int main()
{
    const int nodeCount = 5;
    int roads[nodeCount * nodeCount] = {0};
    int path[nodeCount];

    roads[0 * nodeCount + 1] = roads[1 * nodeCount + 0] = 7000;
    roads[1 * nodeCount + 2] = roads[2 * nodeCount + 1] = 9000;
    roads[0 * nodeCount + 3] = roads[3 * nodeCount + 0] = 11000;
    roads[3 * nodeCount + 2] = roads[2 * nodeCount + 3] = 4000;
    roads[2 * nodeCount + 4] = roads[4 * nodeCount + 2] = 6000;

    int length = findShortestPath(roads, nodeCount, 0, 4, path, nodeCount);
    cout << "Path: ";
    for (int i = 0; i < length; i++)
        cout << path[i] << (i + 1 < length ? " -> " : "\n");
    return 0;
}
#endif
