<?php
//Customer for both admin and cashier

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Customer;

class CustomerController extends Controller
{
    //Admin pagination
    public function indexAdmin()
    {
        //Paginate customers
        $customers = Customer::paginate(10);

        return view('customers-admin', compact('customers'));
    }

    public function addAdmin(Request $request)
    {
        $validatedData = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                'unique:customers,name',
                'regex:/^[a-zA-Z\s]+$/u'
            ],
            'email' => 'required|string|email|max:255|unique:customers,email',
            'address' => 'required|string|max:500',
            'phone' => 'required|numeric|digits_between:1,20|unique:customers,phone',
        ], [
            'name.unique'    => 'This customer name is already registered.',
            'name.regex'     => 'The name may only contain letters and spaces (no numbers or symbols).',
            'email.unique'   => 'The email address is already in use.',
            'phone.unique'   => 'This phone number is already registered.',
            'address.required' => 'The address field cannot be empty.',
        ]);

        //created record
        Customer::create($validatedData);

        return redirect()->route('customers-admin')->with('success', 'Customer record created successfully!');
    }

    public function editAdmin(Request $request, $id)
    {
        $validatedData = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                'unique:customers,name,' . $id,
                'regex:/^[a-zA-Z\s]+$/u'
            ],
            'email' => 'required|string|email|max:255|unique:customers,email,' . $id,
            'address' => 'required|string|max:500',
            'phone' => 'required|numeric|digits_between:1,20|unique:customers,phone,' . $id,
        ], [
            'name.unique' => 'This customer name is already registered.',
            'name.regex' => 'The name may only contain letters and spaces.',
            'email.unique' => 'The email address is already in use.',
            'phone.unique' => 'This phone number is already registered.',
        ]);

        //update by id
        Customer::where('id', $id)->update($validatedData);

        return redirect()->route('customers-admin')->with('success', 'Customer record updated successfully!');
    }

    public function deleteAdmin($id)
    {
        //Find the customer first
        $customer = Customer::findOrFail($id);

        //Check if the customer has any sale history
        if ($customer->sales()->exists()) {
            return redirect()->route('customers-admin')
                ->with('error', 'Cannot delete customer: This person has existing transaction records.');
        }

        //no sales = delete
        $customer->delete();

        return redirect()->route('customers-admin')->with('success', 'Customer deleted successfully!');
    }

    //Cashier pagination
    public function indexCashier()
    {
        $customers = Customer::paginate(10);

        return view('customers-cashier', compact('customers'));
    }

    public function addCashier(Request $request)
    {
        $validatedData = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                'unique:customers,name',
                'regex:/^[a-zA-Z\s]+$/u'
            ],
            'email' => 'required|string|email|max:255|unique:customers,email',
            'address' => 'required|string|max:500',
            'phone' => 'required|numeric|digits_between:1,20|unique:customers,phone',
        ], [
            'name.unique'    => 'This customer name is already registered.',
            'name.regex'     => 'The name may only contain letters and spaces (no numbers or symbols).',
            'email.unique'   => 'The email address is already in use.',
            'phone.unique'   => 'This phone number is already registered.',
            'address.required' => 'The address field cannot be empty.',
        ]);

        Customer::create($validatedData);

        return redirect()->route('customers-cashier')->with('success', 'Customer record created successfully!');
    }

    public function editCashier(Request $request, $id)
    {
        $validatedData = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                'unique:customers,name,' . $id,
                'regex:/^[a-zA-Z\s]+$/u'
            ],
            'email' => 'required|string|email|max:255|unique:customers,email,' . $id,
            'address' => 'required|string|max:500',
            'phone' => 'required|numeric|digits_between:1,20|unique:customers,phone,' . $id,
        ], [
            'name.unique' => 'This customer name is already registered.',
            'name.regex' => 'The name may only contain letters and spaces.',
            'email.unique' => 'The email address is already in use.',
            'phone.unique' => 'This phone number is already registered.',
        ]);

        Customer::where('id', $id)->update($validatedData);

        return redirect()->route('customers-cashier')->with('success', 'Customer record updated successfully!');
    }

    public function deleteCashier($id)
    {
        $customer = Customer::findOrFail($id);

        //Check for existing sale history
        if ($customer->sales()->exists()) {
            return redirect()->route('customers-cashier')
                ->with('error', 'Cannot delete customer: Transaction history found.');
        }

        $customer->delete();

        return redirect()->route('customers-cashier')->with('success', 'Customer deleted successfully!');
    }
}
