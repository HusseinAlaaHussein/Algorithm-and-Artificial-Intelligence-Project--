#include <iostream>
#include <string>
using namespace std;
// Merage Sort
// كل سجل يحمل بيانات تبرع واحدة.
// expiryTime وقت الانتهاء بوحدة موحدة مثل الثواني منذ 1970.
struct Donation
{
    int id;
    string foodName;
    double quantity;
    string unit;
    long long expiryTime;
};

enum SortMode
{
    BY_EXPIRY,
    BY_QUANTITY
};

// نحدد أي سجل يأتي أولًا حسب طريقة الترتيب المطلوبة.
bool comesBeforeOrEqual(Donation first, Donation second, SortMode mode)
{
    if (mode == BY_EXPIRY)
        return first.expiryTime <= second.expiryTime;

    // نرتب مجموعات الوحدات معًا، ثم نقارن الكمية داخل الوحدة نفسها فقط.
    if (first.unit != second.unit)
        return first.unit < second.unit;

    return first.quantity >= second.quantity;
}

void merge(Donation arr[], int left, int mid, int right, SortMode mode)
{
    int n1 = mid - left + 1;
    int n2 = right - mid;

    Donation *L = new Donation[n1];
    Donation *R = new Donation[n2];

    for (int i = 0; i < n1; i++)
        L[i] = arr[left + i];
    for (int j = 0; j < n2; j++)
        R[j] = arr[mid + 1 + j];

    int i = 0, j = 0, k = left;
    while (i < n1 && j < n2)
    {
        if (comesBeforeOrEqual(L[i], R[j], mode))
            arr[k++] = L[i++];
        else
            arr[k++] = R[j++];
    }

    while (i < n1)
        arr[k++] = L[i++];
    while (j < n2)
        arr[k++] = R[j++];

    delete[] L;
    delete[] R;
}

void mergeSort(Donation arr[], int left, int right, SortMode mode)
{
    if (left < right)
    {
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid, mode);
        mergeSort(arr, mid + 1, right, mode);
        merge(arr, left, mid, right, mode);
    }
}

void sortDonations(Donation arr[], int n, SortMode mode)
{
    cout << "Sorting is runing" << endl;
    if (n > 1)
        mergeSort(arr, 0, n - 1, mode);
}

void displayDonations(Donation arr[], int n)
{
    for (int i = 0; i < n; i++)
    {
        cout << "رقم التبرع: " << arr[i].id
             << " | الطعام: " << arr[i].foodName
             << " | الكمية: " << arr[i].quantity << " " << arr[i].unit
             << " | وقت الانتهاء: " << arr[i].expiryTime << endl;
    }
}

// واجهة بسيطة للمتصفح: كل سجل يصل كأربع قيم double:
// [index, quantity, unitCode, expiryTime]. بعد الترتيب تُعاد الفهارس المرتبة.
extern "C" void sortDonationsForWeb(double *records, int n, int mode)
{
    if (records == nullptr || n <= 0)
        return;

    Donation *donations = new Donation[n];
    for (int i = 0; i < n; i++)
    {
        donations[i].id = static_cast<int>(records[i * 4]);
        donations[i].foodName = "";
        donations[i].quantity = records[i * 4 + 1];
        donations[i].unit = to_string(static_cast<int>(records[i * 4 + 2]));
        donations[i].expiryTime = static_cast<long long>(records[i * 4 + 3]);
    }

    SortMode sortMode = mode == 0 ? BY_EXPIRY : BY_QUANTITY;
    sortDonations(donations, n, sortMode);

    for (int i = 0; i < n; i++)
        records[i * 4] = donations[i].id;

    delete[] donations;
}

#ifndef __EMSCRIPTEN__
int main()
{
    Donation donations[] = {
        {0, "وجبة دجاج", 12, "1", 30},
        {1, "خبز بلدي", 40, "2", 20},
        {2, "وجبة أرز", 8, "1", 25},
        {3, "خبز فينو", 65, "2", 35}};
    int n = sizeof(donations) / sizeof(donations[0]);

    sortDonations(donations, n, BY_QUANTITY);
    displayDonations(donations, n);
    return 0;
}
#endif
