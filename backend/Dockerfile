FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY event-invitation.csproj ./
RUN dotnet restore

COPY . ./
RUN dotnet publish -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app

# SQLite-DB liegt in /data, damit sie per Volume persistiert werden kann
RUN mkdir /data && chown app:app /data
ENV ConnectionStrings__Default="Data Source=/data/Event.db" \
    ASPNETCORE_HTTP_PORTS=8080
VOLUME /data

COPY --from=build /app/publish ./

USER app
EXPOSE 8080
ENTRYPOINT ["dotnet", "event-invitation.dll"]
