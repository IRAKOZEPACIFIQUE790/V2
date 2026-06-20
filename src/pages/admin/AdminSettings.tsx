import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/AuthContext'
import { Building, Globe, Mail, Phone, Clock, Shield } from 'lucide-react'

export default function AdminSettings() {
  const { profile } = useAuth()

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your restaurant settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building className="h-5 w-5" />
              Restaurant Information
            </CardTitle>
            <CardDescription>Basic information about your restaurant</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="restaurant-name">Restaurant Name</Label>
              <Input id="restaurant-name" defaultValue="Epicurean Collection" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="restaurant-desc">Description</Label>
              <Input id="restaurant-desc" defaultValue="Premium Dining Experience" />
            </div>
            <Button>Save Changes</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Contact Information
            </CardTitle>
            <CardDescription>How customers can reach you</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" defaultValue="123 Gourmet Avenue, Food City" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone"><Phone className="inline h-3 w-3 mr-1" />Phone</Label>
                <Input id="phone" defaultValue="(555) 123-4567" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email"><Mail className="inline h-3 w-3 mr-1" />Email</Label>
                <Input id="email" defaultValue="info@epicurean.com" />
              </div>
            </div>
            <Button>Save Changes</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Operating Hours
            </CardTitle>
            <CardDescription>When your restaurant is open</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Mon - Thu</Label>
                <Input defaultValue="11:00 AM - 10:00 PM" />
              </div>
              <div className="space-y-2">
                <Label>Fri - Sat</Label>
                <Input defaultValue="11:00 AM - 11:00 PM" />
              </div>
              <div className="space-y-2">
                <Label>Sunday</Label>
                <Input defaultValue="10:00 AM - 09:00 PM" />
              </div>
              <div className="space-y-2">
                <Label>Brunch (Sat-Sun)</Label>
                <Input defaultValue="10:00 AM - 02:00 PM" />
              </div>
            </div>
            <Button>Save Changes</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Admin Account
            </CardTitle>
            <CardDescription>Your administrator account details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-lg bg-muted space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Name</span>
                <span className="font-medium">{profile?.full_name || 'Admin'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Role</span>
                <Badge>Administrator</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                <Badge variant="outline" className="text-green-600 border-green-600">Active</Badge>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Admin account management is handled through Supabase authentication.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
