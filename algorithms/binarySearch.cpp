#include <iostream>
using namespace std;

// يبحث في مصفوفة مرتبة تصاعديًا عن رقم التبرع.
int binarySearch(int ids[], int size, int target)
{
    int left = 0;
    int right = size - 1;

    while (left <= right)
    {
        int mid = left + (right - left) / 2;

        if (ids[mid] == target)
            return mid;
        else if (ids[mid] < target)
            left = mid + 1;
        else
            right = mid - 1;
    }

    return -1;
}

// تستدعيها واجهة الموقع بعد ترتيب أرقام التبرعات تصاعديًا.
extern "C" int binarySearchDonationId(int ids[], int size, int target)
{
    cout << "Binary Search is running" << endl;
    if (ids == nullptr || size <= 0)
        return -1;

    return binarySearch(ids, size, target);
}
// تعمل لو اشتغل الكود ك سي بلس بلس اي بدون
#ifndef __EMSCRIPTEN__
int main()
{
    int ids[] = {1, 4, 7, 12, 18, 25};
    int size = sizeof(ids) / sizeof(ids[0]);
    int target = 12;

    int result = binarySearchDonationId(ids, size, target);
    if (result != -1)
        cout << "Donation ID found at index: " << result << endl;
    else
        cout << "Donation ID not found" << endl;

    return 0;
}
#endif
