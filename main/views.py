from django.shortcuts import render, redirect
from django.core.mail import send_mail
from django.conf import settings
from .models import JobInvite, Project


def home(request):
    projects = Project.objects.all()

    return render(request, 'home.html', {
        'projects': projects,

    })


def invite(request):
    if request.method == "POST":
        name = request.POST.get('name')
        email = request.POST.get('email')
        company = request.POST.get('company')
        message = request.POST.get('message')

        if not message:
            message = "No message provided"

        # Save to DB
        JobInvite.objects.create(
            name=name,
            email=email,
            company=company,
            message=message
        )

        # Format email
        full_message = f"""
New Hire Request

Name: {name}
Email: {email}
Company: {company or "Not provided"}

Message:
{message}
"""

        # Send email
        try:
            send_mail(
                subject=f"New Hire Request from {name}",
                message=full_message,
                from_email=settings.EMAIL_HOST_USER,
                recipient_list=[settings.EMAIL_HOST_USER],
            )
        except Exception as e:
            print("Email failed:", e)

        return redirect('home')

    return render(request, 'invite.html')