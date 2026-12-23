<?php
//Login and Register Process
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    //Show login page
    public function showLogin()
    {
        return view('login');
    }

    //login
    public function login(Request $request)
    {
        $request->validate([
            'login' => 'required',
            'password' => 'required',
        ]);

        $login_type = filter_var($request->login, FILTER_VALIDATE_EMAIL) ? 'email' : 'username';

        if (Auth::attempt([$login_type => $request->login, 'password' => $request->password])) {

            $user = Auth::user();

            $user_role = strtolower($user->role);

            //route
            if ($user_role === 'admin') {
                return redirect()->route('admin.dashboard');
            }

            if ($user_role === 'cashier') {
                return redirect()->route('cashier.dashboard');
            }

            //Logout
            Auth::logout();
            return redirect()->route('login')->withErrors(['login' => 'Login successful, but role is undefined.']);
        }

        return back()->withErrors(['login' => 'Invalid credentials']);
    }
    // Admin Dashboard
    public function adminDashboard()
    {
        return view('admin-dashboard');
    }

    // Cashier Dashboard
    public function cashierDashboard()
    {
        return view('cashier-dashboard');
    }



    //Registration
    public function register(Request $request)
    {
        $request->validate([
            //Checks if a name already exists and duplication
            'username' => 'required|string|max:255|unique:users,username',
            'fullname' => [
                'required',
                'string',
                'max:255',
                'unique:users,fullname',
                'regex:/^[a-zA-Z\s]+$/u'
            ],
            'email' => 'required|string|email|max:255|unique:users,email',
            'password' => 'required|string|min:6|confirmed',
            'role' => 'required|in:admin,cashier',
        ], [
            //Custom alerts for data duplication
            'username.unique' => 'The Username has already been taken.',
            'email.unique'    => 'The Email has already been used.',
            'fullname.unique' => 'This Full Name is already registered.',
            'fullname.regex'  => 'The fullname may only contain letters and spaces.',
        ]);

        User::create([
            'username' => $request->username,
            'fullname' => $request->fullname,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => strtolower($request->role),
        ]);

        return redirect()->back()->with('success', ucfirst($request->role) . ' account created successfully!');
    }
    
    // Show the register view
    public function showRegister()
    {
        $cashiers = User::paginate(10);
        return view('register', compact('cashiers'));
    }

    //Logout
    public function logout()
    {
        Auth::logout();
        request()->session()->invalidate();
        request()->session()->regenerateToken();

        return redirect()->route('login');
    }
}
